"use client";

/**
 * Sidebar icon that redraws its strokes on hover.
 * Each shape gets pathLength="1" so one dash covers the whole stroke,
 * and nav-icon.css animates the dash in when the row is hovered.
 */

import { useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import "./nav-icon.css";

export default function NavIcon({ Icon, size = 16, strokeWidth = 1.75 }: { Icon: LucideIcon; size?: number; strokeWidth?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    ref.current
      ?.querySelectorAll("path, line, polyline, polygon, circle, rect, ellipse")
      .forEach((el) => el.setAttribute("pathLength", "1"));
  }, []);
  return <Icon ref={ref} size={size} strokeWidth={strokeWidth} className="app-nav-icon" />;
}
