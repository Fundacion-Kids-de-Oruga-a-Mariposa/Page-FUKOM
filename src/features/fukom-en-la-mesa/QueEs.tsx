import Image from "next/image";
import Link from "next/link";
import { fukomEnLaMesa } from "@/content/fukom-en-la-mesa";

const { titulo, parrafos, enlaceTexto, enlace } = fukomEnLaMesa.queEs;

export default function QueEs() {
  return (
    <section className="grid grid-cols-2 px-10">
      <div className="flex flex-col gap-3 py-8">
        <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
          {titulo}
        </h2>
        <div className="flex flex-col gap-6 text-xl/6 text-neutral-1000">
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

      <div className="relative mx-auto h-101 w-172.5">
        <Image
          src="/images/programas/fukom-en-la-mesa/suelo.svg"
          alt=""
          width={467}
          height={92}
          className="absolute left-22.25 top-87.25 h-23 w-116.75"
        />
        <Image
          src="/images/programas/fukom-en-la-mesa/personaje.png"
          alt=""
          fill
          sizes="690px"
          className="object-contain"
        />
      </div>
    </section>
  );
}
