import Image from "next/image";
import { fukomEnLaMesa } from "@/content/fukom-en-la-mesa";

const { titulo, descripcion } = fukomEnLaMesa.hero;

export default function Hero() {
  return (
    <section className="h-120 lg:h-105 lg:p-10">
      <div className="relative flex h-full flex-col justify-end overflow-clip px-10 pb-20 pt-10 lg:rounded-24 lg:p-6">
        <Image
          src="/images/hero-movil.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom lg:hidden"
        />
        <Image
          src="/images/programas/placeholder.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover lg:block"
        />
        <div className="relative flex flex-col gap-5 text-neutral-1000 lg:gap-4">
          <h1 className="font-heading text-[40px]/12 font-extrabold lg:text-[56px]/16">
            {titulo}
          </h1>
          <p className="text-base/5 font-medium lg:font-heading lg:text-[32px]/10 lg:font-normal">
            {descripcion.map((linea) => (
              <span key={linea} className="block">
                {linea}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
