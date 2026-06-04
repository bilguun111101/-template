import { useLingui } from "@lingui/react/macro";
import React from "react";
import { type StyleProp, type ViewStyle } from "react-native";

type Props = {
  renderError?(error: Error | string | undefined): React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export class ErrorBoundary extends React.Component<
  React.PropsWithChildren<Props>
> {
  public state: {
    hasError: boolean;
    error: Error | string | undefined;
  } = {
    hasError: false,
    error: undefined,
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      if (this.props.renderError)
        return this.props.renderError(this.state.error);
      return <TranslatedErrorScreen details={this.state.error?.toString()} />;
    }
    return this.props.children;
  }
}

function TranslatedErrorScreen({ details }: { details?: string }) {
  const { _ } = useLingui();

  return <ErrorBoundary />;
}
