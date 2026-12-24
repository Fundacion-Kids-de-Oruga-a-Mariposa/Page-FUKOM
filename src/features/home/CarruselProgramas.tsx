"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { home } from "@/content/home";

const { fotos } = home.carrusel;

const INTERVALO_MS = 5000;

export default function CarruselProgramas() {
  const [indice, setIndice] = useState(0);
  const total = fotos.length;

  const anterior = () => setIndice((i) => (i - 1 + total) % total);
  const siguiente = () => setIndice((i) => (i + 1) % total);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const temporizador = setTimeout(() => {
      setIndice((i) => (i + 1) % total);
    }, INTERVALO_MS);

    return () => clearTimeout(temporizador);
  }, [indice, total]);

  return (
    <section className="bg-primary-200 px-5 py-8 lg:px-20 lg:py-10">
      <div className="flex flex-col gap-4 lg:relative lg:block lg:h-170 lg:w-full lg:overflow-clip">
        <div className="relative h-51.75 w-full overflow-clip rounded-12 lg:h-full lg:rounded-none">
          <div
            className="flex h-full gap-(--espacio-carrusel) transition-transform duration-500 ease-in-out [--espacio-carrusel:24px] lg:[--espacio-carrusel:40px]"
            style={{
              transform: `translateX(calc(${-indice} * (100% + var(--espacio-carrusel))))`,
            }}
          >
            {fotos.map((foto) => (
              <div
                key={foto.src}
                className="relative h-full w-full shrink-0 overflow-clip rounded-12 shadow-[0px_0.33px_2px_0.33px_rgba(0,0,0,0.2),0px_0px_0px_0.33px_rgba(0,0,0,0.08)] lg:rounded-24 lg:shadow-[0px_1px_6px_1px_rgba(0,0,0,0.12),0px_0px_0px_1px_rgba(0,0,0,0.08)]"
              >
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  sizes="(min-width: 1024px) 1280px, 390px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 px-1 lg:absolute lg:inset-x-6 lg:bottom-6 lg:items-start lg:gap-2.5 lg:px-0">
          <div className="flex flex-1">
            <div className="flex items-center gap-2.5 p-2">
              {fotos.map((foto, i) =>
                i === indice ? (
                  <Image
                    key={foto.src}
                    src="/icons/punto-activo.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                ) : (
                  <Image
                    key={foto.src}
                    src="/icons/punto-inactivo.svg"
                    alt=""
                    width={12}
                    height={12}
                  />
                ),
              )}
            </div>
          </div>
          <Button variant="secundario" onClick={anterior}>
            <Image
              src="/icons/chevron.svg"
              alt="Foto anterior"
              width={10}
              height={16}
              className="-mx-0.75 -my-1 rotate-180"
            />
          </Button>
          <Button variant="secundario" onClick={siguiente}>
            <Image
              src="/icons/chevron.svg"
              alt="Foto siguiente"
              width={10}
              height={16}
              className="-mx-0.75 -my-1"
            />
          </Button>
        </div>
      </div>
    </section>
  );
}
