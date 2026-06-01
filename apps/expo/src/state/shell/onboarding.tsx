import { View, Text } from "react-native";
import React from "react";
import * as persisted from "#/state/persisted";

export const OnboardingScreenSteps = {
  Welcome: "Welcome",
  Recommended: "Recommended",
  Home: "Home",
} as const;

type OnboardingStep =
  (typeof OnboardingScreenSteps)[keyof typeof OnboardingScreenSteps];
const onBoardingStepsArray = Object.values(OnboardingScreenSteps);

type Action =
  | { type: "set"; step: OnboardingStep }
  | { type: "skip" }
  | { type: "finish" }
  | { type: "next"; currentStep?: OnboardingStep }
  | { type: "start" };

export type StateContext = persisted.Schema["onboarding"] & {
  isComplete: boolean;
  isActive: boolean;
};
export type DispatchContext = (action: Action) => void;

const stateContext = React.createContext<StateContext>(
  filler(persisted.defaults.onboarding),
);
stateContext.displayName = "OnboardingStateContext";

const dispatchContext = React.createContext<DispatchContext>(() => {});
dispatchContext.displayName = "OnboardingDispatchContext";

function reducer(state: StateContext, action: Action): StateContext {
  switch (action.type) {
    case "set": {
      if (onBoardingStepsArray.includes(action.step)) {
        persisted.write("onboarding", { step: action.step });
        return filler({ ...state, step: action.step });
      }
      return state;
    }
    case "start": {
      persisted.write("onboarding", { step: OnboardingScreenSteps.Welcome });
      return filler({ ...state, step: OnboardingScreenSteps.Welcome });
    }
    case "next": {
      const currentStep = action.currentStep || state.step;
      let nextStep: string = OnboardingScreenSteps.Home;
      switch (currentStep) {
        case OnboardingScreenSteps.Welcome:
          nextStep = OnboardingScreenSteps.Recommended;
          break;
        case OnboardingScreenSteps.Recommended:
          nextStep = OnboardingScreenSteps.Home;
          break;
        default:
          break;
      }
      persisted.write("onboarding", { step: nextStep });
      return filler({ ...state, step: nextStep });
    }
    case "finish": {
      persisted.write("onboarding", { step: OnboardingScreenSteps.Home });
      return filler({ ...state, step: OnboardingScreenSteps.Home });
    }
    case "skip": {
      persisted.write("onboarding", { step: OnboardingScreenSteps.Home });
      return filler({ ...state, step: OnboardingScreenSteps.Home });
    }
    default:
      throw new Error("Invalid action");
  }
}

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const [state, dispatch] = React.useReducer(
    reducer,
    filler(persisted.get("onboarding")),
  );

  React.useEffect(
    () =>
      persisted.onUpdate("onboarding", (next_on_boarding) => {
        const next = next_on_boarding.step;

        if (state.step !== next)
          dispatch({
            type: "set",
            step: next_on_boarding.step as OnboardingStep,
          });
      }),
    [dispatch, state],
  );
  return (
    <stateContext.Provider value={state}>
      <dispatchContext.Provider value={dispatch}>
        {children}
      </dispatchContext.Provider>
    </stateContext.Provider>
  );
}

export function useOnboardingState() {
  return React.useContext(stateContext);
}

export function useOnboardingDispatch() {
  return React.useContext(dispatchContext);
}

function filler(state: persisted.Schema["onboarding"]): StateContext {
  return {
    ...state,
    isComplete: state.step === OnboardingScreenSteps.Home,
    isActive: state.step !== OnboardingScreenSteps.Home,
  };
}
