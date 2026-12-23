import Image from "next/image";
import { aliados } from "@/content/aliados";

const { etiqueta, cifra, titulo, descripcion, imagen } = aliados.destacado;

export default function Destacado() {
  return (
    <section className="px-6 lg:flex lg:h-89.5 lg:px-10">
      <div className="flex flex-col overflow-clip rounded-24 lg:contents">
        <div className="flex bg-primary-100 px-6 py-5 lg:flex-1 lg:items-center lg:rounded-l-24 lg:bg-primary-10 lg:p-4 lg:shadow-[0px_1px_6px_1px_rgba(0,0,0,0.2),0px_0px_0px_1px_rgba(0,0,0,0.08)]">
          <div className="flex flex-1 flex-col gap-4 lg:p-4">
            <div className="contents lg:flex lg:flex-col lg:gap-3">
              <p className="flex w-full items-center gap-2.5 rounded-full bg-yellow-100 px-3 py-2 text-sm/4 font-medium text-neutral-1000 lg:w-fit lg:text-base/5">
                <Image
                  src="/images/aliados/gorro-graduacion.svg"
                  alt=""
                  width={16}
                  height={12}
                  className="h-5 w-6.5 lg:h-3 lg:w-4"
                />
                {etiqueta}
              </p>
              <p className="font-heading text-[40px]/12 font-extrabold text-primary-500 lg:text-[72px]/[86px]">
                {cifra}
              </p>
            </div>
            <div className="contents lg:flex lg:flex-col lg:gap-3">
              <h2 className="text-base/5 font-semibold text-[#000000] lg:text-[28px]/9">
                {titulo}
              </h2>
              <p className="text-base/5 text-neutral-800 lg:text-xl/6 lg:text-neutral-900">
                {descripcion}
              </p>
            </div>
          </div>
        </div>

        <div className="relative order-first h-57.25 overflow-clip lg:order-0 lg:h-auto lg:flex-1 lg:rounded-r-24">
          <Image
            src={imagen}
            alt=""
            fill
            sizes="(min-width: 1024px) 680px, 382px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
