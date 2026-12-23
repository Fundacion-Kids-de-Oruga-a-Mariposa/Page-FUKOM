"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { queHacemos } from "@/content/que-hacemos";

const {
  etiqueta,
  titulo,
  descripcion,
  enlaceTexto,
  enlace,
  anterior,
  siguiente,
  pasos,
} = queHacemos.metodologia;

const flechaBase = "h-2.5 w-1.5 -mx-px lg:h-4 lg:w-2.5 lg:-mx-[3px] lg:-my-1";

export default function Metodologia() {
  const [activo, setActivo] = useState(0);
  const tira = useRef<HTMLDivElement>(null);
  const primeraVez = useRef(true);
  const paso = pasos[activo];
  const esPrimero = activo === 0;
  const esUltimo = activo === pasos.length - 1;

  // En móvil, el paso activo se centra en la tira horizontal.
  useEffect(() => {
    if (primeraVez.current) {
      primeraVez.current = false;
      return;
    }
    const contenedor = tira.current;
    const boton = document.getElementById(`paso-${activo}`);
    if (!contenedor || !boton) return;
    const a = contenedor.getBoundingClientRect();
    const b = boton.getBoundingClientRect();
    contenedor.scrollBy({
      left: b.left + b.width / 2 - (a.left + a.width / 2),
      behavior: "smooth",
    });
  }, [activo]);

  return (
    <section className="flex flex-col gap-4 px-6 lg:gap-6 lg:px-10">
      <div className="flex flex-col gap-4 lg:gap-5">
        <div className="flex flex-col gap-3">
          <p className="hidden text-2xl/8 font-medium text-neutral-800 lg:block">
            {etiqueta}
          </p>
          <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
            {titulo}
          </h2>
        </div>
        <div className="text-base/5 font-medium text-neutral-1000 lg:text-[28px]/9 lg:text-neutral-900">
          <p>{descripcion}</p>
          <p>
            {enlaceTexto}{" "}
            <Link href={enlace.href} className="text-primary-400 underline">
              {enlace.texto}
            </Link>
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:gap-10 lg:p-2.5">
        <div
          ref={tira}
          className="-mx-6 overflow-x-auto scrollbar-none lg:mx-0 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex w-max px-[calc((100vw-194px)/2)] lg:w-full lg:px-0">
            <div className="relative lg:flex-1">
              <div
                aria-hidden="true"
                className="absolute inset-x-24.25 top-22 h-0.5 -translate-y-px bg-neutral-800 lg:inset-x-[calc(100%/14)]"
              />
              <div role="tablist" className="relative flex">
                {pasos.map((item, i) => {
                  const seleccionado = i === activo;
                  return (
                    <button
                      key={item.nombre}
                      type="button"
                      role="tab"
                      id={`paso-${i}`}
                      aria-selected={seleccionado}
                      aria-controls="paso-detalle"
                      onClick={() => setActivo(i)}
                      className="flex w-48.5 shrink-0 cursor-pointer flex-col items-center gap-2.5 lg:w-auto lg:flex-1 lg:shrink"
                    >
                      <span className="flex h-14 w-23.5 items-center justify-center">
                        {seleccionado && (
                          <Image
                            src={item.figura.src}
                            alt=""
                            width={item.figura.ancho}
                            height={56}
                            className="h-14 object-contain"
                            style={{ width: item.figura.ancho }}
                          />
                        )}
                      </span>
                      <span
                        className={`flex size-11 items-center justify-center rounded-full text-[28px]/9 font-semibold ${
                          seleccionado
                            ? "bg-green text-white"
                            : "bg-neutral-300 text-neutral-1000"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className="max-w-44 text-balance text-center text-base/5 font-semibold text-neutral-1000">
                        {item.nombre}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div
          role="tabpanel"
          id="paso-detalle"
          aria-labelledby={`paso-${activo}`}
          className="flex items-center rounded-24 border-2 border-green bg-white p-4 lg:h-56.25"
        >
          <div className="flex flex-1 flex-col gap-6 px-7 py-6.5 lg:flex-row lg:items-end lg:gap-10">
            <p className="font-heading text-[56px]/16 font-extrabold text-green lg:text-[144px]/36">
              {activo + 1}
            </p>
            <div className="flex flex-col gap-3 lg:flex-1">
              <p className="text-base/5 font-medium text-neutral-900 lg:font-semibold">
                {paso.etapa}
              </p>
              <h3 className="text-2xl/8 font-semibold uppercase text-neutral-1000 lg:text-[28px]/9">
                {paso.titulo}
              </h3>
              <p className="text-base/5 font-medium text-[#000000] lg:text-xl/6 lg:font-normal">
                {paso.texto}
              </p>
            </div>
            <div className="flex justify-end gap-4">
              {esPrimero ? (
                <span
                  aria-hidden="true"
                  className="inline-flex items-center rounded-12 bg-neutral-300 px-4 py-3 lg:hidden"
                >
                  <Image
                    src="/icons/chevron.svg"
                    alt=""
                    width={10}
                    height={16}
                    className={`${flechaBase} rotate-180`}
                  />
                </span>
              ) : (
                <Button
                  variant="secundario"
                  compactoEnMovil
                  onClick={() => setActivo(activo - 1)}
                >
                  <Image
                    src="/icons/chevron.svg"
                    alt={anterior}
                    width={10}
                    height={16}
                    className={`${flechaBase} rotate-180`}
                  />
                </Button>
              )}
              {esUltimo ? (
                <span
                  aria-hidden="true"
                  className="inline-flex items-center rounded-12 bg-neutral-300 px-4 py-3 lg:hidden"
                >
                  <Image
                    src="/icons/chevron.svg"
                    alt=""
                    width={10}
                    height={16}
                    className={flechaBase}
                  />
                </span>
              ) : (
                <Button
                  variant="secundario"
                  compactoEnMovil
                  onClick={() => setActivo(activo + 1)}
                >
                  <Image
                    src="/icons/chevron.svg"
                    alt={siguiente}
                    width={10}
                    height={16}
                    className={flechaBase}
                  />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
