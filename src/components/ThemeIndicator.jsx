import { useEffect, useState } from "react";
import "../styles/theme-indicator.css";

export default function ThemeIndicator() {
  const [isDay, setIsDay] = useState(true);

  useEffect(() => {
    const checkTime = () => {
      const hour = new Date().getHours();
      const dayTime = hour >= 6 && hour < 18;

      setIsDay(dayTime);
      document.body.className = dayTime ? "light" : "dark";
    };

    checkTime(); // initial check
    const interval = setInterval(checkTime, 60 * 1000); // every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="theme-indicator">
      {isDay ? "☀️" : "🌙"}
    </div>
  );
}
