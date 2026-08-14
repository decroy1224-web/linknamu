import type { ReactNode } from "react";

interface LinkCardProps {
  href: string;
  label: string;
  icon: ReactNode;
}

export default function LinkCard({ href, label, icon }: LinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-4 font-medium text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
    >
      <span className="shrink-0">{icon}</span>
      <span>{label}</span>
    </a>
  );
}
