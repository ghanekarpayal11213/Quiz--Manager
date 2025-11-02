import { useEffect, useState } from "react";

interface AntiCheatOptions {
  onTabSwitch?: () => void;
  onCopyAttempt?: () => void;
  enabled?: boolean;
}

export function useAntiCheat({
  onTabSwitch,
  onCopyAttempt,
  enabled = true,
}: AntiCheatOptions = {}) {
  const [violations, setViolations] = useState(0);
  const [isTabActive, setIsTabActive] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    const handleVisibilityChange = () => {
      const isHidden = document.hidden;
      setIsTabActive(!isHidden);
      
      if (isHidden) {
        setViolations((prev) => prev + 1);
        onTabSwitch?.();
        console.warn("Tab switch detected - violation recorded");
      }
    };

    const handleBlur = () => {
      setIsTabActive(false);
    };

    const handleFocus = () => {
      setIsTabActive(true);
    };

    const preventCopy = (e: Event) => {
      e.preventDefault();
      setViolations((prev) => prev + 1);
      onCopyAttempt?.();
      console.warn("Copy attempt detected - violation recorded");
      return false;
    };

    const preventContextMenu = (e: Event) => {
      e.preventDefault();
      return false;
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);
    document.addEventListener("copy", preventCopy);
    document.addEventListener("cut", preventCopy);
    document.addEventListener("contextmenu", preventContextMenu);

    document.body.style.userSelect = "none";
    document.body.style.webkitUserSelect = "none";

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("copy", preventCopy);
      document.removeEventListener("cut", preventCopy);
      document.removeEventListener("contextmenu", preventContextMenu);
      
      document.body.style.userSelect = "";
      document.body.style.webkitUserSelect = "";
    };
  }, [enabled, onTabSwitch, onCopyAttempt]);

  return { violations, isTabActive };
}
