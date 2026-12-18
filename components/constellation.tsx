"use client";

import { useEffect, useRef } from "react";

/** How close two dots must be (in px) before a line joins them. */
const LINK = 140;
/** How far the mouse pushes dots away (in px). */
const PUSH = 120;

type Dot = { x: number; y: number; vx: number; vy: number; r: number };

/**
 * Dots that drift across the whole background and join up when they pass
 * close to each other. They move out of the way of the mouse.
 * Stands still for visitors who turn motion off, and pauses in hidden tabs.
 */
export function Constellation() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -9999, y: -9999 };
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let colours = { dot: "", line: "" };

    function readColours() {
      const style = getComputedStyle(document.documentElement);
      colours = {
        dot: style.getPropertyValue("--accent").trim(),
        line: style.getPropertyValue("--muted").trim(),
      };
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio, 2);
      width = innerWidth;
      height = innerHeight;
      element!.width = width * ratio;
      element!.height = height * ratio;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      // About one dot per 14,000 px², so phones get fewer.
      const count = Math.round(Math.min(110, (width * height) / 14000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: 1.5 + Math.random() * 2,
      }));
    }

    function draw() {
      context!.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < LINK) {
            context!.globalAlpha = (1 - distance / LINK) * 0.45;
            context!.strokeStyle = colours.line;
            context!.lineWidth = 1;
            context!.beginPath();
            context!.moveTo(a.x, a.y);
            context!.lineTo(b.x, b.y);
            context!.stroke();
          }
        }
      }
      context!.globalAlpha = 0.7;
      context!.fillStyle = colours.dot;
      for (const { x, y, r } of dots) {
        context!.beginPath();
        context!.arc(x, y, r, 0, Math.PI * 2);
        context!.fill();
      }
    }

    function step() {
      for (const dot of dots) {
        const dx = dot.x - mouse.x;
        const dy = dot.y - mouse.y;
        const distance = Math.hypot(dx, dy);
        if (distance < PUSH && distance > 0) {
          const force = (1 - distance / PUSH) * 0.6;
          dot.vx += (dx / distance) * force;
          dot.vy += (dy / distance) * force;
        }
        // Friction brings pushed dots back to a gentle drift.
        const speed = Math.hypot(dot.vx, dot.vy);
        if (speed > 0.5) {
          dot.vx *= 0.96;
          dot.vy *= 0.96;
        }
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < 0 || dot.x > width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > height) dot.vy *= -1;
        dot.x = Math.max(0, Math.min(width, dot.x));
        dot.y = Math.max(0, Math.min(height, dot.y));
      }
      draw();
      frame = requestAnimationFrame(step);
    }

    function start() {
      cancelAnimationFrame(frame);
      if (still.matches || document.hidden) draw();
      else frame = requestAnimationFrame(step);
    }

    const onMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    const onResize = () => {
      resize();
      start();
    };
    // Redraw in the new colours when the theme changes.
    const themeWatcher = new MutationObserver(() => {
      readColours();
      draw();
    });

    readColours();
    resize();
    start();
    themeWatcher.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    still.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      themeWatcher.disconnect();
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
      still.removeEventListener("change", start);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 size-full"
    />
  );
}
