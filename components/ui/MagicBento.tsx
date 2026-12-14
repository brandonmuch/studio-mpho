"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent, PointerEvent } from "react";
import "./MagicBento.css";

export type MagicBentoDetail = {
  name: string;
  description: string;
  color?: string;
};

export type MagicBentoItem = {
  id: string;
  title: string;
  description?: string;
  image?: string;
  details?: MagicBentoDetail[];
  colSpan?: number;
  rowSpan?: number;
};

type MagicBentoProps = {
  items: MagicBentoItem[];
  columns?: number;
  rowHeight?: number;
  gap?: number;
  radius?: number;
  enableBorderGlow?: boolean;
  enableSpotlight?: boolean;
  spotlightRadius?: number;
  clickEffect?: boolean;
  className?: string;
};

type Ripple = { x: number; y: number; key: number } | null;

function BentoCard({
  item,
  radius,
  spotlightRadius,
  enableBorderGlow,
  enableSpotlight,
  clickEffect
}: {
  item: MagicBentoItem;
  radius: number;
  spotlightRadius: number;
  enableBorderGlow: boolean;
  enableSpotlight: boolean;
  clickEffect: boolean;
}) {
  const [ripple, setRipple] = useState<Ripple>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mb-x", (event.clientX - rect.left) + "px");
    event.currentTarget.style.setProperty("--mb-y", (event.clientY - rect.top) + "px");
  };

  const handleClick = (event: ReactMouseEvent<HTMLElement>) => {
    if (!clickEffect) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setRipple({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      key: Date.now()
    });
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setRipple(null), 850);
  };

  const cardStyle = {
    "--mb-radius": radius + "px",
    "--mb-spotlight-radius": spotlightRadius + "px",
    "--mb-col-span": Math.max(1, item.colSpan ?? 1),
    "--mb-row-span": Math.max(1, item.rowSpan ?? 1)
  } as CSSProperties;

  return (
    <article
      className="magic-bento__card"
      style={cardStyle}
      data-image={item.image ? "" : undefined}
      data-spotlight={enableSpotlight ? "" : undefined}
      data-border-glow={enableBorderGlow ? "" : undefined}
      onPointerMove={handlePointerMove}
      onPointerEnter={(event) => { event.currentTarget.dataset.active = ""; }}
      onPointerLeave={(event) => { delete event.currentTarget.dataset.active; }}
      onClick={handleClick}
    >
      {item.image ? (
        <>
          <Image src={item.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 45vw" className="magic-bento__image" />
          <span className="magic-bento__scrim" />
        </>
      ) : null}
      <div className="magic-bento__body">
        <div className="magic-bento__text">
          <h2>{item.title}</h2>
          {item.description ? <p>{item.description}</p> : null}
        </div>
        {item.details?.length ? (
          <div className="magic-bento__details">
            {item.details.map((detail) => (
              <div className="magic-bento__detail" key={detail.name}>
                {detail.color ? <span className="magic-bento__swatch" style={{ backgroundColor: detail.color }} /> : null}
                <div>
                  <h3>{detail.name}</h3>
                  <p>{detail.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      {ripple ? <span key={ripple.key} className="magic-bento__ripple" style={{ left: ripple.x, top: ripple.y }} /> : null}
    </article>
  );
}

export default function MagicBento({
  items,
  columns = 4,
  rowHeight = 200,
  gap = 12,
  radius = 20,
  enableBorderGlow = true,
  enableSpotlight = true,
  spotlightRadius = 300,
  clickEffect = true,
  className = ""
}: MagicBentoProps) {
  const gridStyle = {
    "--mb-columns": Math.max(1, columns),
    "--mb-row-height": rowHeight + "px",
    "--mb-gap": gap + "px"
  } as CSSProperties;

  return (
    <div className={("magic-bento " + className).trim()} style={gridStyle}>
      {items.map((item) => (
        <BentoCard
          key={item.id}
          item={item}
          radius={radius}
          spotlightRadius={spotlightRadius}
          enableBorderGlow={enableBorderGlow}
          enableSpotlight={enableSpotlight}
          clickEffect={clickEffect}
        />
      ))}
    </div>
  );
}
