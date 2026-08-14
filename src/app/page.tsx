import LinkCard from "@/components/LinkCard";
import { BlogIcon, GitHubIcon, LinkedInIcon } from "@/components/icons";

const profile = {
  name: "홍길동",
  bio: "세계 최강 바이브 코더",
};

const links = [
  { label: "GitHub", href: "https://github.com/", icon: <GitHubIcon /> },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: <LinkedInIcon /> },
  { label: "Blog", href: "https://example.com/blog", icon: <BlogIcon /> },
];

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12 font-sans dark:bg-black">
      <main className="flex w-full max-w-sm flex-col items-center rounded-3xl border border-zinc-200 bg-white px-6 py-10 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-zinc-300 to-zinc-400 text-2xl font-semibold text-white dark:from-zinc-700 dark:to-zinc-600">
          {profile.name[0]}
        </div>

        <h1 className="mt-4 text-xl font-bold text-zinc-900 dark:text-zinc-50">
          {profile.name}
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {profile.bio}
        </p>

        <div className="mt-8 flex w-full flex-col gap-3">
          {links.map((link) => (
            <LinkCard key={link.label} {...link} />
          ))}
        </div>
      </main>
    </div>
  );
}
