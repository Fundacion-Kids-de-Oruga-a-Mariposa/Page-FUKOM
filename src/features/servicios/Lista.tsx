import Image from "next/image";
import { servicios } from "@/content/servicios";

const { titulo, items } = servicios.lista;

export default function Lista() {
  return (
    <section className="overflow-clip">
      <Image
        src="/images/servicios/onda-servicios-movil.svg"
        alt=""
        width={1440}
        height={60}
        className="block h-15 w-360 max-w-none -scale-y-100 lg:hidden"
      />
      <Image
        src="/images/servicios/onda-servicios.svg"
        alt=""
        width={1440}
        height={60}
        className="hidden h-auto w-full rotate-180 lg:block"
      />

      <div className="-mt-px flex flex-col gap-2.5 bg-primary-100 px-6 py-7.5 lg:gap-10 lg:bg-primary-10 lg:px-10 lg:pb-20 lg:pt-10">
        <h2 className="font-heading text-[32px]/10 font-extrabold lg:text-[56px]/16 text-neutral-1000">
          {titulo}
        </h2>
        <ol className="flex flex-col gap-5 lg:grid lg:grid-cols-6">
          {items.map(({ numero, titulo: tituloServicio, descripcion }, i) => (
            <li
              key={numero}
              className={`flex flex-col gap-4 rounded-24 bg-white p-6 lg:gap-5 ${
                i < 3 ? "lg:col-span-2" : "lg:col-span-3"
              }`}
            >
              <span className="font-heading text-[40px]/10 font-extrabold text-primary">
                {numero}
              </span>
              <h3 className="font-heading text-xl/6 text-neutral-1000 lg:font-sans lg:text-2xl/7 lg:font-medium">
                {tituloServicio}
              </h3>
              <p className="text-base/5 font-semibold text-neutral-1000 lg:text-xl/6 lg:font-normal">
                {descripcion}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
