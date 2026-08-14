import LinkCard from "@/components/LinkCard";
import { BlogIcon, GitHubIcon, LinkedInIcon } from "@/components/icons";

const profile = {
  name: "로이",
  bio: "초보 개발자 | AI 개발에 관심이 많아요.",
  avatarUrl: "https://placehold.co/150x150/orange/white",
};

const links = [
  { label: "GitHub", href: "https://github.com/", icon: <GitHubIcon /> },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: <LinkedInIcon /> },
  { label: "Blog", href: "https://example.com/blog", icon: <BlogIcon /> },
];

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#fff8f0] via-[#ffefdf] to-[#ffe1c6] px-6 py-20 font-sans dark:from-stone-900 dark:via-stone-900 dark:to-black">
      <main className="flex w-full max-w-md flex-col items-center">
        <img
          src={profile.avatarUrl}
          alt={profile.name}
          className="h-28 w-28 rounded-full object-cover shadow-[0_10px_30px_rgba(194,120,53,0.25)] ring-4 ring-white/70 dark:ring-white/10"
        />

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-800 dark:text-stone-50">
          {profile.name}
        </h1>
        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
          {profile.bio}
        </p>

        <div className="mt-12 flex w-full flex-col gap-4">
          {links.map((link) => (
            <LinkCard key={link.label} {...link} />
          ))}
        </div>
      </main>
    </div>
  );
}
