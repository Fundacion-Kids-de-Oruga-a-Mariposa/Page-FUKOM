"use client";

import { useState } from "react";

type Zona = {
  id: "soacha" | "alpes";
  etiqueta: string;
  titulo: string;
  cifras: readonly { valor: string; descripcion: string }[];
};

const estilos = {
  soacha: {
    fondo: "bg-secondary-100",
    pin: "text-secondary",
    subrayado: "border-secondary",
  },
  alpes: {
    fondo: "bg-primary-100",
    pin: "text-primary",
    subrayado: "border-primary",
  },
};

export default function ZonasMovil({ zonas }: { zonas: readonly Zona[] }) {
  const [activa, setActiva] = useState<Zona["id"]>(zonas[0].id);
  const zona = zonas.find((z) => z.id === activa) ?? zonas[0];

  return (
    <div className="flex flex-col gap-4 lg:hidden">
      <div role="tablist" className="flex items-start gap-5">
        {zonas.map(({ id, etiqueta }) => {
          const seleccionada = id === activa;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={seleccionada}
              aria-controls={`panel-${id}`}
              onClick={() => setActiva(id)}
              className={`border-b px-5 py-2 text-xl/6 font-semibold ${
                seleccionada
                  ? `text-neutral-1000 ${estilos[id].subrayado}`
                  : "border-neutral-900 text-neutral-900"
              }`}
            >
              {etiqueta}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${zona.id}`}
        aria-labelledby={`tab-${zona.id}`}
        className={`flex min-h-54 flex-col rounded-24 p-4 ${estilos[zona.id].fondo}`}
      >
        <p className="flex items-center gap-3 font-heading text-base/5 uppercase text-neutral-1000">
          <svg
            viewBox="0 0 24 32"
            className={`h-6 w-4.5 shrink-0 ${estilos[zona.id].pin}`}
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0Zm0 16.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Z"
            />
          </svg>
          {zona.titulo}
        </p>
        <div className="mt-4 flex items-start gap-4 text-neutral-1000">
          {zona.cifras.map(({ valor, descripcion }) => (
            <div key={valor} className="min-w-0 flex-1">
              <p className="h-16 font-heading text-[40px]/12 font-extrabold">
                {valor}
              </p>
              <p className="text-sm/4 font-normal">{descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
