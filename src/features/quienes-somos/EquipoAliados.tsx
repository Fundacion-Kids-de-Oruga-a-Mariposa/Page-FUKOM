import Image from "next/image";
import Button from "@/components/ui/Button";
import { quienesSomos } from "@/content/quienes-somos";

const { titulo, items } = quienesSomos.equipoAliados;

export default function EquipoAliados() {
  return (
    <section className="flex flex-col gap-4 px-6 lg:gap-8 lg:px-10 lg:pb-1 lg:pt-4.25">
      <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
        {titulo}
      </h2>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-8">
        {items.map(({ titulo: tituloTarjeta, descripcion, boton, href }) => (
          <article
            key={tituloTarjeta}
            className="flex flex-col overflow-clip rounded-24 lg:flex-1 lg:flex-row lg:items-center bg-white shadow-[0px_1px_6px_1px_rgba(0,0,0,0.2),0px_0px_0px_1px_rgba(0,0,0,0.08)]"
          >
            <div className="relative h-50 w-full shrink-0 lg:h-63 lg:w-63">
              <Image
                src="/images/programas/placeholder.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 252px, 382px"
                className="object-cover"
              />
            </div>

            <div className="flex w-full flex-col items-start gap-5 px-4 pb-4 pt-8 lg:flex-1 lg:pt-16">
              <div className="flex w-full flex-col gap-2">
                <h3 className="text-2xl/8 font-semibold text-neutral-1000 lg:text-[32px]/10">
                  {tituloTarjeta}
                </h3>
                <p className="text-base/5 font-semibold text-neutral-800 lg:text-xl/6 lg:font-medium">
                  {descripcion}
                </p>
              </div>
              <Button variant="secundario" href={href} compactoEnMovil>
                {boton}
                <Image
                  src="/icons/chevron.svg"
                  alt=""
                  width={6}
                  height={10}
                  className="-mr-px ml-px"
                />
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
