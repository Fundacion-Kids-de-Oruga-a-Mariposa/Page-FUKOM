import Image from "next/image";
import { fukomVida } from "@/content/fukom-vida";

const { titulo, pasos } = fukomVida.comoFunciona;

export default function ComoFunciona() {
  return (
    <section className="overflow-clip">
      <Image
        src="/images/programas/fukom-vida/onda-como-funciona.svg"
        alt=""
        width={1440}
        height={60}
        className="block h-15 w-360 max-w-none -scale-y-100 lg:hidden"
      />
      <Image
        src="/images/programas/fukom-vida/onda-como-funciona.svg"
        alt=""
        width={1440}
        height={60}
        className="hidden h-auto w-full rotate-180 lg:block"
      />

      <div className="-mt-px flex flex-col gap-2.5 bg-green-10 px-6 py-7.5 lg:gap-10 lg:px-10 lg:pb-20 lg:pt-10">
        <h2 className="font-heading text-[32px]/10 font-extrabold lg:text-[56px]/16 text-neutral-1000">
          {titulo}
        </h2>
        <ol className="-mr-6 flex items-stretch gap-5 overflow-x-auto pr-6 lg:mr-0 lg:overflow-visible lg:pr-0">
          {pasos.map(({ numero, destacado, texto }) => (
            <li
              key={numero}
              className="flex w-[333.33px] shrink-0 flex-col gap-4 rounded-24 bg-white p-6 lg:w-auto lg:flex-1 lg:shrink lg:gap-5"
            >
              <span className="font-heading text-[40px]/10 font-extrabold text-green">
                {numero}
              </span>
              <p className="text-base/5 font-medium text-neutral-1000 lg:text-xl/6 lg:font-normal">
                <strong className="font-bold">{destacado}</strong> {texto}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
