import Image from "next/image";
import { aliados } from "@/content/aliados";

const { titulo, descripcion, pregunta, modalidades } = aliados.contribucion;

export default function Contribucion() {
  return (
    <section className="overflow-clip">
      <Image
        src="/images/aliados/onda-contribucion-movil.svg"
        alt=""
        width={430}
        height={60}
        className="block h-auto w-full lg:hidden"
      />
      <Image
        src="/images/aliados/onda-contribucion.svg"
        alt=""
        width={1440}
        height={60}
        className="hidden h-auto w-full -scale-y-100 lg:block"
      />

      <div className="-mt-px flex flex-col gap-3 bg-primary-100 py-7.5 pl-8.5 lg:gap-6 lg:bg-primary-10 lg:p-10">
        <div className="flex flex-col gap-3 pr-8.5 lg:gap-5 lg:pr-0">
          <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16 lg:text-[#000000]">
            {titulo}
          </h2>
          <p className="text-base/5 text-neutral-1000 lg:text-xl/6">
            {descripcion}
          </p>
        </div>

        <p className="pr-8.5 font-heading text-base/5 text-neutral-1000 lg:pr-0 lg:text-[28px]/8">
          {pregunta}
        </p>

        <ul className="-mt-0.5 flex gap-[19.142px] overflow-x-auto pr-8.5 lg:mt-0 lg:overflow-visible lg:pr-0">
          {modalidades.map(({ icono, texto }) => (
            <li
              key={texto}
              className="flex min-h-[170.913px] w-[255.959px] shrink-0 flex-col gap-[16.408px] rounded-[27.346px] bg-white p-[21.877px] lg:w-auto lg:flex-1 lg:shrink lg:gap-[22.434px]"
            >
              <Image
                src={icono.src}
                alt=""
                width={icono.ancho}
                height={56}
                className="h-14 w-auto self-start"
              />
              <p className="whitespace-pre-line font-heading text-xl/6 font-normal text-neutral-1000 lg:font-sans lg:text-[22px]/[27.5px] lg:font-semibold">
                {texto}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
