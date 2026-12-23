import Image from "next/image";
import Link from "next/link";
import { pintandoMiFuturo } from "@/content/pintando-mi-futuro";

const { etiqueta, titulo, descripcion, enlaceTexto, enlace } =
  pintandoMiFuturo.queEs;

export default function QueEs() {
  return (
    <section className="flex flex-col gap-4 px-6 lg:grid lg:grid-cols-2 lg:gap-0 lg:px-10">
      <div className="contents lg:flex lg:flex-col lg:gap-4 lg:py-8">
        <p className="flex w-fit items-center gap-2.5 rounded-full bg-yellow-100 px-3 py-2 text-base/5 font-medium text-neutral-1000">
          <Image
            src="/icons/insignia-programa.svg"
            alt=""
            width={20}
            height={24}
            className="h-5 w-4 lg:h-6 lg:w-5"
          />
          {etiqueta}
        </p>
        <div className="contents lg:flex lg:flex-col lg:gap-3">
          <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
            {titulo}
          </h2>
          <div className="order-2 flex flex-col gap-5 text-base/5 text-neutral-1000 lg:order-0 lg:gap-6 lg:text-xl/6">
            <p>{descripcion}</p>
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
      </div>

      <div className="relative order-1 h-90 lg:order-0 lg:h-auto">
        <Image
          src="/images/programas/pintando-mi-futuro/suelo.svg"
          alt=""
          width={467}
          height={92}
          className="absolute left-[13.35%] top-[78.6%] h-13.5 w-[73%] lg:left-[12.9%] lg:top-82 lg:h-23 lg:w-[67.7%]"
        />
        <div className="absolute left-[25.09%] top-0 h-[87.74%] w-[49.56%] lg:inset-0 lg:h-auto lg:w-auto lg:p-2.5">
          <div className="relative size-full">
            <Image
              src="/images/programas/pintando-mi-futuro/personaje.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 190px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
