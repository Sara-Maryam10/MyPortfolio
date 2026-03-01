"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current.mx = e.clientX;
      pos.current.my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX - 4 + "px";
        dotRef.current.style.top = e.clientY - 4 + "px";
      }
    };

    const animate = () => {
      const p = pos.current;
      p.rx += (p.mx - p.rx) * 0.12;
      p.ry += (p.my - p.ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = p.rx - 18 + "px";
        ringRef.current.style.top = p.ry - 18 + "px";
      }
      requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMove);
    const raf = requestAnimationFrame(animate);

    const interactables = document.querySelectorAll("a, button");
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        if (dotRef.current) dotRef.current.style.transform = "scale(2.5)";
        if (ringRef.current) ringRef.current.style.transform = "scale(1.5)";
      });
      el.addEventListener("mouseleave", () => {
        if (dotRef.current) dotRef.current.style.transform = "scale(1)";
        if (ringRef.current) ringRef.current.style.transform = "scale(1)";
      });
    });

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed w-2 h-2 bg-accent rounded-full pointer-events-none z-[9999] transition-transform duration-150"
        style={{ mixBlendMode: "difference" }}
      />
      <div
        ref={ringRef}
        className="fixed w-9 h-9 border border-accent rounded-full pointer-events-none z-[9998] transition-all duration-300"
        style={{ mixBlendMode: "difference" }}
      />
    </>
  );
}
