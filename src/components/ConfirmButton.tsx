"use client";

import type { ReactNode } from "react";

// A submit button that asks first. Used for one-tap actions that can't be undone (deleting a post, recipe or
// clean-up) or that bother someone else (reporting). The browser's own confirm dialog works everywhere,
// including iPhone Safari, and needs no extra UI.
export function ConfirmButton({
  message,
  className,
  title,
  children,
}: {
  message: string;
  className?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <button
      className={className}
      title={title}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
