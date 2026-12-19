import React, { useState } from 'react';
import { Sparkles, MoveHorizontal } from 'lucide-react';

export const SmileComparator: React.FC = () => {
  const [slider, setSlider] = useState(64);
  const smileSrc = `${import.meta.env.BASE_URL}images/smile-holiday.jpg`;

  return (
    <div className="rounded-3xl border border-[#E5DEC9] bg-white p-5 shadow-[0_20px_50px_-24px_rgba(11,59,54,0.2)] sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3B36]/8 px-3 py-1 text-xs font-semibold text-[#0B3B36]">
            <Sparkles className="h-3.5 w-3.5 text-[#C59B38]" />
            Simulador Interactivo de Estética
          </span>
          <h3 className="mt-2 font-serif-display text-xl font-semibold text-[#0B3B36]">
            Luminosidad natural antes vs. después del tratamiento
          </h3>
        </div>
        <span className="text-xs font-medium text-[#5A6E6A]">
          Deslizá para comparar
        </span>
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0F2421] select-none">
        {/* Capa "Antes" (tono más cálido / opaco simulado con filtro CSS limpio) */}
        <img
          src={smileSrc}
          alt="Antes del blanqueamiento dental"
          className="h-full w-full object-cover object-center"
          style={{ filter: 'saturate(0.82) brightness(0.9) sepia(0.18)' }}
        />

        {/* Capa "Después" (sonrisa radiante limpia) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
        >
          <img
            src={smileSrc}
            alt="Después del blanqueamiento dental"
            className="h-full w-full object-cover object-center"
            style={{ filter: 'brightness(1.04) contrast(1.03)' }}
          />
        </div>

        {/* Línea divisoria */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#F5E6C4] shadow-[0_0_12px_rgba(245,230,196,0.9)]"
          style={{ left: `${slider}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F5E6C4] bg-[#0B3B36] text-[#F5E6C4] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-[#0B3B36]/85 px-3 py-1 text-xs font-semibold text-[#F5E6C4] backdrop-blur-sm">
          Después • Sonrisa Fiestas
        </span>
        <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          Antes
        </span>

        <input
          type="range"
          min={10}
          max={90}
          value={slider}
          onChange={(e) => setSlider(Number(e.target.value))}
          aria-label="Comparar antes y después"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
};
