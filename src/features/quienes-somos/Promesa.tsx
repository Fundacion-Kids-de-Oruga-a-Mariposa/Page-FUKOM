import Image from "next/image";
import { quienesSomos } from "@/content/quienes-somos";

const { etiqueta, texto } = quienesSomos.promesa;

export default function Promesa() {
  return (
    <section className="overflow-clip">
      <Image
        src="/images/quienes-somos/onda-promesa.svg"
        alt=""
        width={1440}
        height={60}
        className="block h-15 w-360 max-w-none -scale-y-100 lg:h-auto lg:w-full"
      />

      <div className="-mt-px bg-secondary px-6 pb-10 pt-5 text-white lg:px-10">
        <div className="flex flex-col gap-2.5 p-2.5">
          <div className="flex items-center justify-between">
            <p
              aria-hidden="true"
              className="text-[64px]/[0.87] font-bold lg:text-[128px]/[1.2]"
            >
              ”
            </p>
            <p className="font-heading text-xl/6 font-extrabold lg:text-[28px]/8 lg:font-normal">
              {etiqueta}
            </p>
          </div>
          <p className="text-2xl/8 font-semibold lg:text-[40px]/[50px] lg:font-bold">
            {texto}
          </p>
        </div>
      </div>

      <Image
        src="/images/quienes-somos/onda-promesa.svg"
        alt=""
        width={1440}
        height={60}
        className="-mt-px block h-15 w-360 max-w-none lg:h-auto lg:w-full"
      />
    </section>
  );
}
