import { useEffect, useState } from "react";
import "./Hero.css";

const BIO_TEXT =
  "I'm a computer science student curious about building things for the " +
  "web that feel intuitive. I enjoy tinkering with projects that " +
  "blend visuals and interaction, figuring out how to make something " +
  "complex feel approachable. Previously focused on design work, now " +
  "diving into frontend development while keeping an eye on good design " +
  "and smooth user experiences.";

const STORAGE_KEY = "hero-typed";
const TYPE_SPEED_MS = 20;
const CARET_LINGER_MS = 1000;

function shouldSkipTyping() {
  return (
    sessionStorage.getItem(STORAGE_KEY) === "done" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function Hero() {
  const [typedLength, setTypedLength] = useState(() =>
    shouldSkipTyping() ? BIO_TEXT.length : 0
  );
  const [caretVisible, setCaretVisible] = useState(() => !shouldSkipTyping());

  useEffect(() => {
    if (typedLength >= BIO_TEXT.length) return;

    const interval = setInterval(() => {
      setTypedLength((length) => {
        const next = length + 1;
        if (next >= BIO_TEXT.length) {
          clearInterval(interval);
          sessionStorage.setItem(STORAGE_KEY, "done");
          return BIO_TEXT.length;
        }
        return next;
      });
    }, TYPE_SPEED_MS);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (typedLength === BIO_TEXT.length && caretVisible) {
      const timeout = setTimeout(
        () => setCaretVisible(false),
        CARET_LINGER_MS
      );
      return () => clearTimeout(timeout);
    }
  }, [typedLength, caretVisible]);

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Hi there,</h1>
        <div className="hero-text">
          <span className="sr-only">{BIO_TEXT}</span>
          <p className="hero-text-sizer" aria-hidden="true">
            {BIO_TEXT}
          </p>
          <p className="hero-text-typed" aria-hidden="true">
            {BIO_TEXT.slice(0, typedLength)}
            {caretVisible && (
              <span className="hero-caret" aria-hidden="true"></span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
