import { useTheme } from "next-themes";
import { BsFillMoonFill, BsFillSunFill } from "react-icons/bs";
import { THEMES } from "../../shared/enums";

const ThemeToggle = ({ className }: { className: string }) => {
  const { resolvedTheme, setTheme } = useTheme();

  // Both icons are rendered and CSS picks one, so the static page matches in either theme.
  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      className={className}
      onClick={() => setTheme(resolvedTheme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK)}
    >
      <BsFillMoonFill className="text-lg dark:hidden" />
      <BsFillSunFill className="hidden text-xl dark:block" />
    </button>
  );
};

export default ThemeToggle;
