import Image from "next/image";
import { fukomVida } from "@/content/fukom-vida";

const { titulo, pasos } = fukomVida.comoFunciona;

export default function ComoFunciona() {
  return (
    <section>
      <Image
        src="/images/programas/fukom-vida/onda-como-funciona.svg"
        alt=""
        width={1440}
        height={60}
        className="block h-auto w-full rotate-180"
      />

      <div className="-mt-px flex flex-col gap-10 bg-green-10 px-10 pb-20 pt-10">
        <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
          {titulo}
        </h2>
        <ol className="flex items-stretch gap-5">
          {pasos.map(({ numero, destacado, texto }) => (
            <li
              key={numero}
              className="flex flex-1 flex-col gap-5 rounded-24 bg-white p-6"
            >
              <span className="font-heading text-[40px]/10 font-extrabold text-green">
                {numero}
              </span>
              <p className="text-xl/6 text-neutral-1000">
                <strong className="font-bold">{destacado}</strong> {texto}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
