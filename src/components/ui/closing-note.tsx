import type { ReactNode } from "react";

export function ClosingNote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="closing-note">
      <h3>{title}</h3>
      <p>{children}</p>
    </aside>
  );
}
