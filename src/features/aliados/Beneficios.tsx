import Image from "next/image";
import { aliados } from "@/content/aliados";

const { titulo, items } = aliados.beneficios;

const fondos = {
  verde: "bg-green-10",
  azul: "bg-primary-100",
  amarillo: "bg-yellow-alpha-10",
  naranja: "bg-secondary-alpha-10",
};

export default function Beneficios() {
  return (
    <section className="flex flex-col gap-4 px-6 lg:gap-8 lg:p-10">
      <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
        {titulo}
      </h2>

      <div className="-mr-6 flex gap-4 overflow-x-auto pr-6 lg:mr-0 lg:overflow-visible lg:pr-0">
        {items.map(({ color, icono, titulo: tituloTarjeta, descripcion }) => (
          <article
            key={tituloTarjeta}
            className={`flex h-59 w-65 min-w-65 shrink-0 grow-0 flex-col gap-5 overflow-clip rounded-24 p-6 lg:h-auto lg:w-auto lg:min-w-0 lg:flex-1 lg:shrink lg:grow lg:overflow-visible ${fondos[color]}`}
          >
            <Image
              src={icono.src}
              alt=""
              width={icono.ancho}
              height={56}
              className="h-14 w-auto self-start"
            />
            <div className="flex flex-col gap-4 text-xl/6 text-neutral-1000">
              <h3 className="font-heading font-extrabold">{tituloTarjeta}</h3>
              <p className="text-base/5 font-medium lg:text-xl/6 lg:font-normal">
                {descripcion}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
