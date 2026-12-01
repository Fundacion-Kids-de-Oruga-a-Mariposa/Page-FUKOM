import { fukomEnLaMesa } from "@/content/fukom-en-la-mesa";

const { titulo, items } = fukomEnLaMesa.pilares;

export default function Pilares() {
  return (
    <section className="flex flex-col gap-8 px-10">
      <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
        {titulo}
      </h2>
      <ul className="grid grid-cols-4 gap-5">
        {items.map(({ titulo: tituloPilar, descripcion }) => (
          <li
            key={tituloPilar}
            className="flex flex-col gap-4 rounded-24 bg-yellow-alpha-10 p-6"
          >
            <h3 className="font-heading text-xl/6 font-extrabold uppercase text-neutral-1000">
              {tituloPilar}
            </h3>
            <p className="text-xl/6 text-neutral-800">{descripcion}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
