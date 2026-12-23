import Image from "next/image";
import Button from "@/components/ui/Button";
import { equipo } from "@/content/equipo";

const { titulo, descripcion, tarjeta, imagen, etiqueta } = equipo.voluntariado;

const iconos = {
  estrella: {
    src: "/images/equipo/voluntariado/estrella.svg",
    posicion: "inset-0",
  },
  corazon: {
    src: "/images/equipo/voluntariado/corazon.svg",
    posicion: "left-[8.71px] top-[6.37px] h-[39.075px] w-[34.443px]",
  },
};

export default function Voluntariado() {
  return (
    <section className="flex flex-col gap-4 lg:gap-8 lg:pb-10">
      <div className="flex flex-col gap-4 px-6 lg:gap-5 lg:px-10">
        <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
          {titulo}
        </h2>
        <p className="text-base/5 font-medium text-neutral-1000 lg:hidden">
          {descripcion}
        </p>
      </div>

      <div className="px-6 lg:flex lg:h-112.5 lg:px-10">
        <div className="flex flex-col overflow-clip rounded-24 lg:contents">
          <div className="flex items-center bg-primary-200 px-6 py-5 lg:flex-1 lg:rounded-l-24 lg:p-4 lg:shadow-[0px_1px_6px_1px_rgba(0,0,0,0.2),0px_0px_0px_1px_rgba(0,0,0,0.08)]">
            <div className="flex flex-1 flex-col items-start gap-4 lg:gap-8 lg:p-4">
              <p className="font-heading text-base/5 font-normal text-[#666666] lg:w-151 lg:font-sans lg:text-2xl/8 lg:font-medium lg:text-neutral-1000">
                {tarjeta.texto}
              </p>

              <ul className="flex flex-col gap-2">
                {tarjeta.beneficios.map(({ icono, texto }, indice) => (
                  <li
                    key={indice}
                    className="flex items-center gap-3 lg:gap-4.5"
                  >
                    <span className="relative size-[39.578px] shrink-0 lg:size-13">
                      <span className="absolute left-0 top-0 size-13 origin-top-left scale-[0.7611] lg:scale-100">
                        <Image
                          src={iconos[icono].src}
                          alt=""
                          width={52}
                          height={52}
                          className={`absolute ${iconos[icono].posicion}`}
                        />
                      </span>
                    </span>
                    <span className="font-heading text-base/5 font-normal text-neutral-1000 lg:font-sans lg:text-2xl/8 lg:font-semibold">
                      {texto}
                    </span>
                  </li>
                ))}
              </ul>

              <Button variant="secundario" href={tarjeta.href} compactoEnMovil>
                {tarjeta.boton}
                <Image
                  src="/icons/chevron.svg"
                  alt=""
                  width={6}
                  height={10}
                  className="-mr-px ml-px"
                />
              </Button>
            </div>
          </div>

          <div className="relative order-first h-57.25 overflow-clip lg:order-0 lg:h-auto lg:flex-1 lg:rounded-r-24">
            <Image
              src={imagen}
              alt=""
              fill
              sizes="(min-width: 1024px) 680px, 366px"
              className="object-cover"
            />
            <p className="absolute bottom-7 right-7 hidden rounded-full bg-yellow-100 px-3 py-2 text-base/5 font-medium text-neutral-1000 lg:block">
              {etiqueta}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
