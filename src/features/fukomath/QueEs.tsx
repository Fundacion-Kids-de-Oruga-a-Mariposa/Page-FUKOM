import Image from "next/image";
import { fukomath } from "@/content/fukomath";

const { titulo, descripcion } = fukomath.queEs;

export default function QueEs() {
  return (
    <section className="grid grid-cols-2 px-10">
      <div className="flex flex-col gap-3 py-8">
        <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
          {titulo}
        </h2>
        <p className="text-xl/6 text-neutral-1000">{descripcion}</p>
      </div>

      <div className="relative">
        <Image
          src="/images/programas/fukomath/suelo.svg"
          alt=""
          width={467}
          height={92}
          className="absolute left-[17.2%] top-71.5 h-23 w-[67.7%]"
        />
        <Image
          src="/images/programas/fukomath/personaje.png"
          alt=""
          fill
          sizes="50vw"
          className="object-contain p-2.5"
        />
      </div>
    </section>
  );
}
