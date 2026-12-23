import { pintandoMiFuturo } from "@/content/pintando-mi-futuro";

const { titulo, items } = pintandoMiFuturo.pilares;

export default function Pilares() {
  return (
    <section className="flex flex-col gap-4 px-6 lg:gap-8 lg:px-10">
      <h2 className="font-heading text-[32px]/10 font-extrabold lg:text-[56px]/16 text-neutral-1000">
        {titulo}
      </h2>
      <ul className="-mr-6 flex gap-5 overflow-x-auto pr-6 lg:mr-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pr-0">
        {items.map(({ titulo: tituloPilar, descripcion }) => (
          <li
            key={tituloPilar}
            className="flex w-81.25 shrink-0 flex-col gap-4 rounded-24 bg-primary-10 p-6 lg:w-auto lg:shrink"
          >
            <h3 className="font-heading text-xl/6 font-extrabold uppercase text-neutral-1000">
              {tituloPilar}
            </h3>
            <p className="text-base/5 font-medium text-neutral-800 lg:text-xl/6 lg:font-normal">
              {descripcion}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
