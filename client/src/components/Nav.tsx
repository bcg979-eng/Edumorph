import { BookOpenCheck, LogOut, Moon, Sun, UserRound } from "lucide-react";
import { Button } from "./ui/Button";
import { useAppStore } from "../store/appStore";

const publicItems = [
  ["Features", "features"],
  ["Agents", "agents"],
  ["SDG 4", "sdg"],
  ["Login", "login"],
  ["Signup", "signup"]
];

const appItems = [
  ["Dashboard", "dashboard"],
  ["Course", "course"],
  ["Playground", "playground"],
  ["Quiz", "quiz"],
  ["Revision", "revision"],
  ["Analytics", "analytics"],
  ["SDG 4", "sdg-dashboard"],
  ["Mentor", "mentor"],
  ["Profile", "profile"],
  ["Admin", "admin"]
];

export function Nav() {
  const { authed, currentPage, setPage, logout, theme, setTheme } = useAppStore();
  const items = authed ? appItems : publicItems;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/72 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <button onClick={() => setPage(authed ? "dashboard" : "landing")} className="flex items-center gap-2 text-left">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-aurora text-ink shadow-glow">
            <BookOpenCheck size={22} />
          </span>
          <span>
            <span className="block font-display text-lg font-bold">EduMorph AI</span>
            <span className="block text-xs text-slate-400">Adaptive SDG 4 learning</span>
          </span>
        </button>
        <div className="hidden items-center gap-1 lg:flex">
          {items.map(([label, page]) => (
            <button
              key={page}
              onClick={() => setPage(page)}
              className={`rounded-lg px-3 py-2 text-sm transition ${currentPage === page ? "bg-white/12 text-aurora" : "text-slate-300 hover:bg-white/8 hover:text-white"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button
            aria-label="Toggle theme"
            variant="secondary"
            className="h-10 w-10 px-0"
            icon={theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          />
          {authed ? (
            <Button variant="ghost" icon={<LogOut size={17} />} onClick={logout}>Exit</Button>
          ) : (
            <Button icon={<UserRound size={17} />} onClick={() => setPage("signup")}>Signup</Button>
          )}
        </div>
      </nav>
      <div className="flex gap-1 overflow-x-auto px-4 pb-3 lg:hidden">
        {items.map(([label, page]) => (
          <button
            key={page}
            onClick={() => setPage(page)}
            className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm ${currentPage === page ? "bg-white/12 text-aurora" : "text-slate-300"}`}
          >
            {label}
          </button>
        ))}
      </div>
    </header>
  );
}
