import Image from "next/image";
import Link from "next/link";
import { unete } from "@/content/unete";

const { titulo, descripcion, boton, items } = unete.perfiles;

export default function Perfiles() {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-5 px-10">
        <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
          {titulo}
        </h2>
        <p className="text-[28px]/9 font-medium text-neutral-900">
          {descripcion}
        </p>
      </div>

      <ul className="flex gap-5 overflow-x-auto px-10 py-2">
        {items.map(({ id, categoria, nombre, detalle }) => (
          <li
            key={id}
            className="relative flex w-91.5 shrink-0 flex-col overflow-clip rounded-24 bg-white shadow-[0px_1px_6px_1px_rgba(0,0,0,0.2),0px_0px_0px_1px_rgba(0,0,0,0.08)]"
          >
            <div className="relative h-85">
              <Image
                src="/images/programas/placeholder.png"
                alt=""
                fill
                sizes="366px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 px-5 py-4 font-heading text-neutral-1000">
              <div className="flex flex-col gap-2">
                <p className="text-2xl/7">{nombre}</p>
                <p className="text-base/5 text-neutral-900">{detalle}</p>
              </div>
              <Link
                href={boton.href}
                className="inline-flex items-center gap-2.5 self-end rounded-12 px-5 py-3 font-sans text-base/5 underline ring-1 ring-inset ring-neutral-1000 hover:bg-neutral-100"
              >
                {boton.texto}
                <Image src="/icons/chevron.svg" alt="" width={6} height={10} />
              </Link>
            </div>
            <span className="absolute right-5 top-5 rounded-full bg-yellow-100 px-3 py-2 font-sans text-base/5 font-medium text-neutral-1000">
              {categoria}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
