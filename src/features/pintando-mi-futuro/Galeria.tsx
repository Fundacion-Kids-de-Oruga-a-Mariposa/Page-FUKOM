import Image from "next/image";
import { pintandoMiFuturo } from "@/content/pintando-mi-futuro";

const { titulo, obras } = pintandoMiFuturo.galeria;

export default function Galeria() {
  return (
    <section className="flex flex-col gap-10 py-1">
      <h2 className="px-10 font-heading text-[56px]/16 font-extrabold text-neutral-1000">
        {titulo}
      </h2>
      <ul className="flex gap-6 overflow-x-auto px-10 py-2">
        {obras.map(({ id, categoria, nombre, detalle, precio }) => (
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
              <p className="text-right text-[28px]/8">{precio}</p>
            </div>
            <span className="absolute left-63 top-5.5 rounded-full bg-yellow-100 px-3 py-2 font-sans text-base/5 font-medium text-neutral-1000">
              {categoria}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
