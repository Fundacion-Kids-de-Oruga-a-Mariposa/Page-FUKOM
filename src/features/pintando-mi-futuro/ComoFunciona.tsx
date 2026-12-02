import Image from "next/image";
import { pintandoMiFuturo } from "@/content/pintando-mi-futuro";

const { titulo, pasos } = pintandoMiFuturo.comoFunciona;

export default function ComoFunciona() {
  return (
    <section>
      <Image
        src="/images/programas/pintando-mi-futuro/onda-como-funciona.svg"
        alt=""
        width={1440}
        height={60}
        className="block h-auto w-full rotate-180"
      />

      <div className="-mt-px flex flex-col gap-10 bg-primary-200 px-10 pb-20 pt-10">
        <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
          {titulo}
        </h2>
        <ol className="flex items-stretch gap-5">
          {pasos.map(({ numero, destacado, texto }) => (
            <li
              key={numero}
              className="flex flex-1 flex-col gap-5 rounded-24 bg-white p-6"
            >
              <span className="font-heading text-[40px]/10 font-extrabold text-primary">
                {numero}
              </span>
              <p className="text-xl/6 text-neutral-1000">
                {destacado && <span className="font-medium">{destacado} </span>}
                {texto}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
