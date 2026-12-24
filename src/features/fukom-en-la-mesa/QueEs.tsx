import Image from "next/image";
import Link from "next/link";
import { fukomEnLaMesa } from "@/content/fukom-en-la-mesa";

const { titulo, parrafos, enlaceTexto, enlace } = fukomEnLaMesa.queEs;

export default function QueEs() {
  return (
    <section className="flex flex-col gap-4 px-6 lg:grid lg:grid-cols-2 lg:gap-0 lg:px-10">
      <div className="contents lg:flex lg:flex-col lg:gap-3 lg:py-8">
        <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
          {titulo}
        </h2>
        <div className="order-2 flex flex-col gap-5 text-base/5 text-neutral-1000 lg:order-0 lg:gap-6 lg:text-xl/6">
          {parrafos.map((parrafo) => (
            <p key={parrafo}>{parrafo}</p>
          ))}
          <p>
            {enlaceTexto}{" "}
            <Link
              href={enlace.href}
              className="font-medium text-primary-400 underline"
            >
              {enlace.texto}
            </Link>
          </p>
        </div>
      </div>

      <div className="relative order-1 h-99.5 lg:order-0 lg:mx-auto lg:h-101 lg:w-172.5">
        <Image
          src="/images/programas/fukom-en-la-mesa/suelo.svg"
          alt=""
          width={467}
          height={92}
          className="absolute left-[13.35%] top-[81.66%] h-13.5 w-[73%] lg:left-22.25 lg:top-87.25 lg:h-23 lg:w-116.75"
        />
        <div className="absolute left-[19.83%] top-0 h-[86.93%] w-[60.33%] lg:inset-0 lg:h-auto lg:w-auto">
          <div className="relative size-full">
            <Image
              src="/images/programas/fukom-en-la-mesa/personaje-movil.png"
              alt=""
              fill
              sizes="230px"
              className="object-contain lg:hidden"
            />
            <Image
              src="/images/programas/fukom-en-la-mesa/personaje.png"
              alt=""
              fill
              sizes="690px"
              className="hidden object-contain lg:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
