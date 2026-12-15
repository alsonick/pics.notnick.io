import { ThemeToggle } from "./ThemeToggle";
import { FiShuffle } from "react-icons/fi";
import { useEffect, useState } from "react";

interface Props {
  onShuffle: () => void;
}

export const Nav = ({ onShuffle }: Props) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // At the top of the page the bar is see-through, so it matches the page
    // background exactly. Once scrolled it gets a translucent tint of the
    // page's own colour behind it plus a faint border. That colour is the top
    // of the green glow in `Layout`: emerald-50 in light mode, and emerald-950
    // at 30% over zinc-950 (rgb 7 19 18) in dark mode. The border is always
    // there, just transparent at the top, so the bar never changes height.
    <nav
      className={`fixed inset-x-0 top-0 z-10 border-b ${
        scrolled
          ? "border-zinc-200/70 bg-emerald-50/70 backdrop-blur-md dark:border-zinc-800/70 dark:bg-[rgb(7_19_18/0.7)]"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <span className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Nicholas Njoki
        </span>

        <div className="flex gap-2">
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border
            border-zinc-200 bg-white/70 text-zinc-600 shadow-xs backdrop-blur-sm
            transition duration-300 hover:text-zinc-900 active:scale-90 dark:border-zinc-800
            dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:text-zinc-100"
            onClick={onShuffle}
            title="Shuffle pictures"
            aria-label="Shuffle pictures"
          >
            <FiShuffle className="text-lg" />
          </button>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};
