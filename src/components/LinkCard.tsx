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
      className="flex w-full items-center gap-4 rounded-2xl border border-white/60 bg-white/40 px-5 py-4 font-medium text-stone-700 shadow-[0_4px_20px_rgba(194,120,53,0.08)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/60 hover:shadow-[0_6px_24px_rgba(194,120,53,0.14)] dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:hover:bg-white/10"
    >
      <span className="shrink-0 text-stone-500 dark:text-stone-300">{icon}</span>
      <span>{label}</span>
    </a>
  );
}
