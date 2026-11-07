"use client";

import { Children, useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import styles from "./HorizontalRail.module.css";

type Props = { id: string; label: string; children: ReactNode; variant?: "sectors" | "services" };

/** Native overflow, without autoplay, wheel interception or duplicated slides.
 * Server-rendered children retain every link and description in the initial HTML.
 */
export default function HorizontalRail({ id, label, children, variant = "sectors" }: Props) {
  const track = useRef<HTMLOListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [ready, setReady] = useState(false);
  const cards = Children.toArray(children);
  const updateEdges = useCallback(() => {
    const el = track.current;
    if (el) setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    setReady(true);
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateEdges]);

  function move(direction: -1 | 1, end?: "start" | "end") {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild;
    const stride = (first?.getBoundingClientRect().width ?? el.clientWidth) + parseFloat(getComputedStyle(el).columnGap || "0");
    const amount = stride * Math.max(1, Math.floor(el.clientWidth / stride));
    el.scrollTo({
      left: end === "start" ? 0 : end === "end" ? el.scrollWidth : el.scrollLeft + direction * amount,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLOListElement>) {
    // Leave link activation, Tab and the vertical arrow/wheel behavior untouched.
    if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return;
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1, event.key === "Home" ? "start" : event.key === "End" ? "end" : undefined);
  }

  return <div className={styles.rail} data-rail={variant}>
    <div className={styles.toolbar}>
      <p id={`${id}-hint`} className={styles.hint}>{cards.length} {variant === "sectors" ? "univers à explorer" : "services à découvrir"}<span aria-hidden="true"> · Faites défiler</span></p>
      <div className={styles.controls} hidden={!ready}>
        <button type="button" className={styles.arrow} aria-label={`${label} : précédent`} aria-controls={id} disabled={edges.start} onClick={() => move(-1)}><span aria-hidden="true">←</span></button>
        <button type="button" className={styles.arrow} aria-label={`${label} : suivant`} aria-controls={id} disabled={edges.end} onClick={() => move(1)}><span aria-hidden="true">→</span></button>
      </div>
    </div>
    <ol ref={track} id={id} className={`${styles.track} ${styles[variant]}`} aria-label={label} aria-describedby={`${id}-hint`} tabIndex={0} onScroll={updateEdges} onKeyDown={onKeyDown}>
      {cards.map((card, index) => <li key={index} className={styles.item}>{card}</li>)}
    </ol>
  </div>;
}
