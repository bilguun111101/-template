import React from "react";

export const ScrollbarOffsetContext = React.createContext<{
  isWithinOffsetView: boolean;
}>({
  isWithinOffsetView: false,
});
ScrollbarOffsetContext.displayName = "ScrollbarOffsetContext";
