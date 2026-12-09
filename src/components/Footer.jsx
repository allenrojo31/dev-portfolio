import "./Footer.css";
import { useState, useEffect } from "react";

export default function Footer() {
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      const day = now
        .toLocaleString("en-US", {
          timeZone: "Asia/Manila",
          weekday: "long",
        })
        .toUpperCase();

      const time = now.toLocaleString("en-US", {
        timeZone: "Asia/Manila",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });

      setDateTime(`${day} ${time} MNL`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-text">
          <p>&copy; 2026. Allen Rojo</p>
          <div className="footer-timestamp">{dateTime}</div>
        </div>

        <div className="footer-logo">
          <img
            src="/images/wordmark.svg"
            alt="ALLENROJO"
            width="1648"
            height="320"
          />
        </div>
      </div>
    </footer>
  );
}
