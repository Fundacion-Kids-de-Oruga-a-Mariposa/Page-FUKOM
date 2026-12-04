import Image from "next/image";
import { servicios } from "@/content/servicios";

const { titulo, items } = servicios.lista;

export default function Lista() {
  return (
    <section>
      <Image
        src="/images/servicios/onda-servicios.svg"
        alt=""
        width={1440}
        height={60}
        className="block h-auto w-full rotate-180"
      />

      <div className="-mt-px flex flex-col gap-10 bg-primary-10 px-10 pb-20 pt-10">
        <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
          {titulo}
        </h2>
        <ol className="grid grid-cols-6 gap-5">
          {items.map(({ numero, titulo: tituloServicio, descripcion }, i) => (
            <li
              key={numero}
              className={`flex flex-col gap-5 rounded-24 bg-white p-6 ${
                i < 3 ? "col-span-2" : "col-span-3"
              }`}
            >
              <span className="font-heading text-[40px]/10 font-extrabold text-primary">
                {numero}
              </span>
              <h3 className="text-2xl/7 font-medium text-neutral-1000">
                {tituloServicio}
              </h3>
              <p className="text-xl/6 text-neutral-1000">{descripcion}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
