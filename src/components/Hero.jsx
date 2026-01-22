import "./Hero.css";
import { useState, useEffect } from "react";

export default function Hero() {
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
    <section className="hero">
      <div className="hero-content">
        <h1>Hi there,</h1>
        <p>
          I'm a computer science student curious about building things for the
          web and making them feel right. I enjoy tinkering with projects that
          blend visuals and interaction, figuring out how to make something
          complex feel approachable. Previously focused on design work, now
          diving into frontend development while keeping an eye on good design
          and smooth user experiences.
        </p>
      </div>
      <div className="hero-timestamp">{dateTime}</div>
    </section>
  );
}
