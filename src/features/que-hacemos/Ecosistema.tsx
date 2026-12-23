import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { queHacemos } from "@/content/que-hacemos";

const { titulo, descripcion, invitacion } = queHacemos.ecosistema;
const { contexto, titulo: tituloMovil, enlace, items } = home.programas;

export default function Ecosistema() {
  return (
    <section className="overflow-clip">
      <Image
        src="/images/que-hacemos/onda-ecosistema-movil.svg"
        alt=""
        width={1440}
        height={60}
        className="block h-15 w-360 max-w-none -scale-y-100 lg:hidden"
      />
      <Image
        src="/images/onda-programas.svg"
        alt=""
        width={1440}
        height={60}
        className="hidden h-auto w-full rotate-180 lg:block"
      />

      <div className="flex flex-col gap-2.5 bg-yellow-alpha-10 px-8.5 py-7.5 lg:gap-10 lg:px-10 lg:pb-20 lg:pt-10">
        <div className="hidden flex-col gap-5 lg:flex">
          <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
            {titulo}
          </h2>
          <p className="text-xl/6 text-neutral-1000">{descripcion}</p>
        </div>

        <div className="flex flex-col gap-3 lg:hidden">
          <p className="text-base/5 text-neutral-1000">{contexto}</p>
          <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000">
            {tituloMovil}
          </h2>
        </div>

        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:gap-5">
          {items.map(
            ({ titulo: tituloPrograma, descripcion, destacado, href }) => (
              <article
                key={tituloPrograma}
                className="flex flex-col gap-8 rounded-24 bg-white p-6 shadow-[0px_1px_3px_rgba(0,0,0,0.2)] lg:flex-row"
              >
                <div className="flex aspect-242/200 w-full overflow-clip rounded-20 bg-white p-1 shadow-[0px_1px_6px_1px_rgba(0,0,0,0.2),0px_0px_0px_1px_rgba(0,0,0,0.08)] lg:aspect-auto lg:w-60.5 lg:shrink-0">
                  <div className="relative flex-1 overflow-clip rounded-16">
                    <Image
                      src="/images/programas/placeholder.png"
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 234px, 314px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-5 text-neutral-1000">
                  <div className="flex items-center gap-3">
                    <h3 className="flex-1 text-xl/6 font-semibold lg:text-[28px]/9">
                      {tituloPrograma}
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
                  <p className="text-base/5 lg:text-xl/6 lg:font-medium">
                    {descripcion}
                  </p>
                  <Link
                    href={href}
                    className="flex w-fit items-center gap-3 rounded-12 px-3 py-1 text-sm/4 underline lg:text-base/5 lg:font-medium"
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
            ),
          )}
        </div>
      </div>

      <div className="relative flex items-end justify-center bg-yellow-100 px-6 py-5 lg:justify-start lg:px-35">
        <p className="flex-1 text-center text-2xl/8 font-semibold text-white lg:text-left lg:text-[40px]/[50px] lg:font-bold">
          {invitacion}
        </p>
        <Image
          src="/images/leo-invita.svg"
          alt=""
          width={95}
          height={132}
          className="absolute left-[39.5px] top-[-41.5px] hidden lg:block"
        />
      </div>
    </section>
  );
}
