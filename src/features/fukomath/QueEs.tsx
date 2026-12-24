import Image from "next/image";
import { fukomath } from "@/content/fukomath";

const { titulo, descripcion } = fukomath.queEs;

export default function QueEs() {
  return (
    <section className="flex flex-col gap-4 px-6 lg:grid lg:grid-cols-2 lg:gap-0 lg:px-10">
      <div className="contents lg:flex lg:flex-col lg:gap-3 lg:py-8">
        <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
          {titulo}
        </h2>
        <p className="order-2 text-base/5 text-neutral-1000 lg:order-0 lg:text-xl/6">
          {descripcion}
        </p>
      </div>

      <div className="relative order-1 h-90 lg:order-0 lg:h-auto">
        <Image
          src="/images/programas/fukomath/suelo.svg"
          alt=""
          width={467}
          height={92}
          className="absolute left-[13.35%] top-[79.2%] h-13.5 w-[73%] lg:left-[17.2%] lg:top-71.5 lg:h-23 lg:w-[67.7%]"
        />
        <div className="absolute left-[24.17%] top-0 h-[88.06%] w-[51.66%] lg:inset-0 lg:h-auto lg:w-auto lg:p-2.5">
          <div className="relative size-full">
            <Image
              src="/images/programas/fukomath/personaje-movil.png"
              alt=""
              fill
              sizes="200px"
              className="object-contain lg:hidden"
            />
            <Image
              src="/images/programas/fukomath/personaje.png"
              alt=""
              fill
              sizes="50vw"
              className="hidden object-contain lg:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
