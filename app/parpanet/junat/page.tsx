"use client";

import { useEffect, useRef, useState } from "react";
import TrainDepartures from "@/components/TrainDepartures";

// The original junalahdot.fi departure screens
const screens = [
  { name: "Hiekkaharju – Koivukylä", src: "https://junalahdot.fi/hiekkaharju?command=fs&id=61&dt=dep&lang=1&did=177&title=Hiekkaharju%20-%20Koivukyl%C3%A4" },
  { name: "Rekola", src: "https://junalahdot.fi/rekola?command=fs&id=177&dt=dep&lang=1" },
  { name: "Rekola", src: "https://junalahdot.fi/rekola?command=fs&id=395&dt=dep&lang=1" },
  { name: "Hiekkaharju", src: "https://junalahdot.fi/hiekkaharju?command=fs&id=61&dt=dep&lang=1" },
  { name: "Pasila", src: "https://junalahdot.fi/pasila?command=fs&id=58&dt=dep&lang=1" },
  { name: "Pasila", src: "https://junalahdot.fi/pasila?command=fs&id=56&dt=dep&lang=1" },
];

// The screens are designed for 1200×800, so render them at that size and scale them down to fit
const SCREEN_W = 1200;
const SCREEN_H = 800;

function ScaledScreen({ src }: { src: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / SCREEN_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="relative w-full overflow-hidden rounded-lg bg-black" style={{ aspectRatio: `${SCREEN_W} / ${SCREEN_H}` }}>
      <embed
        src={src}
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})` }}
      />
    </div>
  );
}

export default function Junat() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans px-4 pt-10 pb-20">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2">Junat 🚂</h2>
        <p className="text-center text-gray-400 text-sm mb-8">
          Reaaliaikaiset lähdöt, myöhästymiset ja perumiset. Päivittyy automaattisesti.
        </p>
        <TrainDepartures defaultStation="RKL" />

	<h3 className="text-2xl font-bold text-center mt-16 mb-6">Sm7-vuorot 🚆</h3>
      	<iframe
	 src="/sm7.html#TKL"
         title="Sm7-vuorot"
    	 loading="lazy"
	 className="w-full h-[720px] rounded-lg border-0"
	/>
	</div>

      <div className="max-w-7xl mx-auto mt-16">
        <h3 className="text-2xl font-bold text-center mb-8">Asemanäytöt 📺</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {screens.map((s, i) => (
            <div key={i} className="flex flex-col gap-2">
              <span className="text-lg font-semibold text-center">{s.name}</span>
              <ScaledScreen src={s.src} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
