import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";

const { contexto, titulo, invitacion, enlace, items } = home.programas;

export default function Programas() {
  return (
    <section>
      <Image
        src="/images/inicio/onda-programas-movil.svg"
        alt=""
        width={430}
        height={127}
        className="block h-auto w-full lg:hidden"
      />
      <Image
        src="/images/onda-programas.svg"
        alt=""
        width={1440}
        height={60}
        className="hidden h-auto w-full rotate-180 lg:block"
      />

      <div className="flex flex-col gap-6 bg-yellow-alpha-10 px-6 pb-16 lg:gap-10 lg:px-10 lg:pb-20 lg:pt-10">
        <div className="flex flex-col gap-4 lg:gap-3">
          <p className="text-xl/6 font-medium text-neutral-1000 lg:text-2xl/8 lg:text-neutral-800">
            {contexto}
          </p>
          <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
            {titulo}
          </h2>
        </div>

        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:gap-5">
          {items.map(({ titulo, descripcion, destacado, href }) => (
            <article
              key={titulo}
              className="flex flex-col gap-8 rounded-24 bg-white p-6 drop-shadow-[0px_1px_3px_rgba(0,0,0,0.2)] lg:flex-row lg:items-start lg:drop-shadow-none"
            >
              <div className="aspect-[242/200] w-full shrink-0 overflow-clip rounded-20 bg-white p-1 lg:aspect-auto lg:size-44 lg:rounded-24 lg:p-3 shadow-[0px_1px_6px_1px_rgba(0,0,0,0.12),0px_0px_0px_1px_rgba(0,0,0,0.08)]">
                <div className="relative size-full overflow-clip rounded-16">
                  <Image
                    src="/images/programas/placeholder.png"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 152px, 326px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="flex w-full flex-col gap-4 text-neutral-1000 lg:flex-1 lg:gap-5">
                <div className="flex items-center gap-3">
                  <h3 className="flex-1 text-2xl/8 font-semibold lg:text-[28px]/9">
                    {titulo}
                  </h3>
                  {destacado && (
                    <Image
                      src="/icons/insignia.svg"
                      alt=""
                      width={27}
                      height={32}
                    />
                  )}
                </div>
                <p className="text-base/5 font-medium lg:text-xl/6">
                  {descripcion}
                </p>
                <Link
                  href={href}
                  className="flex w-fit items-center gap-3 rounded-12 px-3 py-1 text-base/5 font-medium underline"
                >
                  {enlace}
                  <Image
                    src="/icons/chevron.svg"
                    alt=""
                    width={6}
                    height={10}
                    className="-mx-px"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="relative flex items-end bg-secondary py-5 pl-[124px] pr-5 lg:px-[140px]">
        <p className="flex-1 text-2xl/8 font-semibold text-white lg:text-[40px]/[50px] lg:font-bold">
          {invitacion}
        </p>
        <Image
          src="/images/leo-invita.svg"
          alt=""
          width={95}
          height={132}
          className="absolute left-[19px] top-[-34px] h-auto w-[99px] lg:left-[39.5px] lg:top-[-41.5px] lg:w-[95px]"
        />
      </div>
    </section>
  );
}
