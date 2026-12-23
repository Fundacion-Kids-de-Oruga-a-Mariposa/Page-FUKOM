"use client";

import { useState } from "react";
import Image from "next/image";
import { aliados } from "@/content/aliados";

const { titulo, categorias } = aliados.nuestrosAliados;

const logos: Record<string, { caja: string; imagen: string }> = {
  "universidad-distrital": {
    caja: "w-[151px] lg:w-[179.36px]",
    imagen: "left-0 top-[-5.88%] h-[116.11%] w-full",
  },
  unir: {
    caja: "w-[160px] lg:w-[237px]",
    imagen: "left-[-5.99%] top-[-82.16%] h-[266.87%] w-[112.28%]",
  },
  compensar: {
    caja: "w-[163px] lg:w-[204px]",
    imagen: "left-[0.26%] top-[-45.63%] h-[191.25%] w-full",
  },
};

export default function NuestrosAliados() {
  const [activa, setActiva] = useState<string>(categorias[0].id);
  const categoria = categorias.find(({ id }) => id === activa) ?? categorias[0];

  return (
    <section className="flex flex-col gap-4 px-6 lg:gap-8 lg:px-10">
      <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
        {titulo}
      </h2>

      <div className="flex flex-col gap-4 lg:gap-6">
        <div
          role="tablist"
          className="-mr-6 flex items-start overflow-x-auto pr-6 lg:mr-0 lg:gap-5 lg:overflow-visible lg:pr-0"
        >
          {categorias.map(({ id, etiqueta }) => {
            const seleccionada = id === activa;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`pestana-${id}`}
                aria-selected={seleccionada}
                aria-controls="panel-aliados"
                onClick={() => setActiva(id)}
                className={`flex shrink-0 cursor-pointer flex-col gap-1 whitespace-nowrap rounded-12 px-5 py-1 text-base/5 font-semibold first:pl-0 lg:py-2 lg:text-xl/6 lg:first:pl-5 ${
                  seleccionada ? "text-neutral-1000" : "text-neutral-900"
                }`}
              >
                {etiqueta}
                <span
                  aria-hidden="true"
                  className={`block w-full border-b-2 ${
                    seleccionada ? "border-secondary" : "border-neutral-900"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="panel-aliados"
          aria-labelledby={`pestana-${categoria.id}`}
          className="grid grid-cols-2 gap-3 lg:flex lg:items-start lg:gap-6"
        >
          {categoria.aliados.map(({ id, nombre, logo }) => (
            <div
              key={id}
              className="flex justify-center rounded-[8px] border-[0.667px] border-secondary px-[10.667px] py-[5.333px] lg:block lg:rounded-12 lg:border lg:px-4 lg:py-2"
            >
              <div
                className={`relative h-11.75 overflow-hidden lg:h-14 ${logos[id].caja}`}
              >
                <Image
                  src={logo}
                  alt={nombre}
                  width={474}
                  height={148}
                  className={`absolute max-w-none ${logos[id].imagen}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
