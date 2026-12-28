"use client";

import { useLayoutEffect, useRef, useState } from "react";
import HrLetterDocument from "@/app/components/HrLetterDocument";
import type { HrLetter } from "@/lib/hr-letters";

/** A4 width in CSS pixels (210 mm at 96 dpi): the letter is laid out at this width, exactly as in the PDF. */
const A4_PX = 794;

type Head = { siteName: string; email: string; phone: string };

/** The letter as it will print, scaled down to fit the column. Updates as the form changes. */
export default function LetterPreview({ letter, head, offerNumber }: { letter: HrLetter; head: Head; offerNumber?: string | null }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!outer.current || !inner.current) return;
      const s = Math.min(1, outer.current.clientWidth / A4_PX);
      setScale(s);
      setHeight(inner.current.offsetHeight * s);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (outer.current) ro.observe(outer.current);
    if (inner.current) ro.observe(inner.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outer} className="w-full overflow-hidden rounded-2xl bg-slate-200" style={{ height: height || undefined }}>
      <div ref={inner} style={{ width: A4_PX, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        <HrLetterDocument letter={letter} head={head} offerNumber={offerNumber} />
      </div>
    </div>
  );
}
