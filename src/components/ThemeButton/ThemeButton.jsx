import { useContext } from "react";
import { ThemeContext } from "@/contexts/theme/ThemeProvider";
import { IoSunny, IoMoon } from "react-icons/io5";

import styles from "@/components/ThemeButton/ThemeButton.module.css";

export default function ThemeButton() {
  const { theme, themeToggler } = useContext(ThemeContext);
  return (
    <button className={styles.themeButton} onClick={themeToggler}>
      {theme === "dark" ? (
        <IoSunny size={26} color={`var(--color-warning)`} />
      ) : (
        <IoMoon size={26} />
      )}
    </button>
  );
}
