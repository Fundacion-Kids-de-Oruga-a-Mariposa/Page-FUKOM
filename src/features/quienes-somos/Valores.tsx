import Image from "next/image";
import { quienesSomos } from "@/content/quienes-somos";

const { titulo, pista, items } = quienesSomos.valores;

const fondos = {
  verde: "bg-green-10",
  azul: "bg-primary-10",
  amarillo: "bg-yellow-alpha-10",
  naranja: "bg-secondary-alpha-10",
  rojo: "bg-red-alpha-10",
};

export default function Valores() {
  return (
    <section id="valores" className="flex flex-col gap-4 px-6 lg:gap-8 lg:p-10">
      <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
        {titulo}
      </h2>

      <p className="text-base/5 font-medium text-neutral-1000 lg:hidden">
        {pista}
      </p>

      <div className="-mr-6 flex items-stretch gap-4 overflow-x-auto pr-6 lg:mr-0 lg:overflow-visible lg:pr-0">
        {items.map(({ color, icono, titulo: tituloValor, descripcion }) => (
          <article
            key={tituloValor}
            className={`flex w-[259.2px] shrink-0 flex-col gap-4 rounded-20 px-4 py-6 text-neutral-1000 lg:w-auto lg:flex-1 lg:shrink ${fondos[color]}`}
          >
            <Image
              src={icono.src}
              alt=""
              width={icono.ancho}
              height={56}
              className="h-14 w-auto self-start"
            />
            <h3 className="whitespace-pre-line font-heading text-xl/6 font-extrabold">
              {tituloValor}
            </h3>
            <p className="text-base/5 font-medium lg:text-xl/6 lg:font-normal">
              {descripcion}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
