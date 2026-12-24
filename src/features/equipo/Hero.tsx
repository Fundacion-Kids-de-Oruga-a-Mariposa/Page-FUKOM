import Image from "next/image";
import { equipo } from "@/content/equipo";

const { titulo, descripcion } = equipo.hero;

export default function Hero() {
  return (
    <section className="relative flex h-120 flex-col lg:h-105 justify-end overflow-clip px-10 pb-20 pt-10">
      <Image
        src="/images/hero-movil.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-bottom lg:hidden"
      />
      <Image
        src="/images/equipo/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-bottom lg:block"
      />
      <div className="relative flex w-full flex-col lg:w-328 gap-5 text-neutral-1000">
        <h1 className="font-heading text-[40px]/12 font-extrabold lg:text-[56px]/16">
          {titulo}
        </h1>
        <p className="text-base/5 font-medium lg:text-[32px]/10">
          {descripcion}
        </p>
      </div>
    </section>
  );
}
