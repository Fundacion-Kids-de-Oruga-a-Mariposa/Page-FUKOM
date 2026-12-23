"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { equipo } from "@/content/equipo";

const { titulo, pista, cerrar, miembros } = equipo.nuestroEquipo;

export default function NuestroEquipo() {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [seleccionado, setSeleccionado] = useState<number | null>(null);
  const miembro = seleccionado === null ? null : miembros[seleccionado];

  const abrir = (indice: number) => {
    setSeleccionado(indice);
    dialogo.current?.showModal();
  };

  return (
    <section
      id="nuestro-equipo"
      className="flex flex-col gap-4 px-6 lg:gap-8 lg:px-10"
    >
      <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
        {titulo}
      </h2>

      <p className="text-base/5 font-medium text-neutral-1000 lg:hidden">
        {pista}
      </p>

      <div className="-mb-2 -mr-6 flex gap-6 overflow-x-auto pb-2 pr-6 lg:mb-0 lg:mr-0 lg:overflow-visible lg:pb-0 lg:pr-0">
        {miembros.map(({ nombre, cargo, foto }, indice) => (
          <button
            key={nombre}
            type="button"
            onClick={() => abrir(indice)}
            className="group relative flex h-75 w-54 shrink-0 cursor-pointer flex-col justify-end overflow-clip rounded-24 text-left lg:h-97.25 lg:w-auto lg:flex-1 lg:shrink shadow-[0px_2px_6px_-2px_rgba(0,0,0,0.19),0px_0px_0px_1px_rgba(0,0,0,0.08)] outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <Image
              src={foto}
              alt=""
              fill
              sizes="253px"
              className="object-cover"
            />

            <span className="relative block w-full px-4 pb-2.5 lg:pb-4">
              <span className="block font-heading text-xl/6 text-neutral-1000 lg:text-[28px]/8">
                {nombre}
              </span>
              <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] motion-reduce:transition-none">
                <span className="overflow-hidden text-base/5 font-medium lg:text-xl/6 text-neutral-1000">
                  {cargo}
                </span>
              </span>
            </span>

            <span className="relative block h-6 w-full rounded-b-16 bg-secondary-200 transition-colors duration-300 group-hover:bg-secondary group-focus-visible:bg-secondary motion-reduce:transition-none" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogo}
        aria-labelledby="perfil-nombre"
        onClose={() => setSeleccionado(null)}
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) {
            evento.currentTarget.close();
          }
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-91.5 max-w-[calc(100%-2rem)] overflow-y-auto rounded-24 bg-white p-0 backdrop:bg-black/50 lg:h-110 lg:w-220 lg:max-w-none lg:overflow-clip"
      >
        {miembro && (
          <div className="flex h-full flex-col lg:flex-row">
            <div className="relative aspect-square w-full shrink-0 lg:aspect-auto lg:h-full lg:w-91.5">
              <Image
                src={miembro.foto}
                alt=""
                fill
                sizes="366px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-6 bg-secondary" />
            </div>

            <div className="flex flex-col gap-4 px-6 py-5 lg:w-128.5 lg:p-6">
              <div className="flex items-center justify-between">
                <p className="flex-1 rounded-full bg-yellow-100 px-3 py-2 text-center text-base/5 font-medium text-neutral-1000 lg:flex-none lg:text-left">
                  {miembro.cargo}
                </p>
                <button
                  type="button"
                  aria-label={cerrar}
                  onClick={() => dialogo.current?.close()}
                  className="absolute right-3.25 top-4.5 cursor-pointer lg:static lg:-m-2 lg:p-2"
                >
                  <Image
                    src="/icons/cerrar.svg"
                    alt=""
                    width={13}
                    height={13}
                    className="size-5 lg:size-3.25"
                  />
                </button>
              </div>
              <h3
                id="perfil-nombre"
                className="font-heading text-2xl/7 text-neutral-1000 lg:text-[32px]/10"
              >
                {miembro.nombre}
              </h3>
              <p className="font-heading text-base/5 font-normal text-[#666666] lg:font-sans lg:text-lg/7 lg:font-medium">
                {miembro.biografia}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
