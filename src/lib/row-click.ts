import type * as React from "react";

export function rowClickIgnored(event: React.MouseEvent): boolean {
  return (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    (event.target instanceof Element &&
      event.target.closest("a, button, input, label, select, textarea") !==
        null) ||
    (window.getSelection()?.toString() ?? "") !== ""
  );
}
