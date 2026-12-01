import { useSyncExternalStore } from "react";
import { Switch } from "@/components/ui/switch";

const root = () => document.documentElement;

// follows data-theme, so toggles from astro-themes (tab sync, OS change) move the switch too
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** Light/dark switch in the nav, used as `<ThemeToggler client:load />`; astro-themes (ThemeHead.astro) saves and applies it. */
function ThemeToggler() {
  // the server can't know the theme and renders it off; the `dark:` classes show it on until hydration
  const dark = useSyncExternalStore(
    subscribe,
    () => root().dataset.theme === "dark",
    () => false,
  );

  function toggle(checked: boolean) {
    document.dispatchEvent(
      new CustomEvent("set-theme", { detail: checked ? "dark" : "light" }),
    );
  }

  return (
    <Switch
      aria-label="Dunkles Farbschema"
      checked={dark}
      onCheckedChange={toggle}
      className="rounded-sm *:data-[slot=switch-thumb]:rounded-sm dark:bg-primary! dark:*:data-[slot=switch-thumb]:translate-x-[calc(100%-2px)]! dark:*:data-[slot=switch-thumb]:bg-primary-foreground!"
    />
  );
}

export default ThemeToggler;
