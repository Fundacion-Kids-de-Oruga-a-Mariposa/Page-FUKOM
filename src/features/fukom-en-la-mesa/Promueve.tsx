import { fukomEnLaMesa } from "@/content/fukom-en-la-mesa";

const { titulo, items } = fukomEnLaMesa.promueve;

export default function Promueve() {
  return (
    <section className="flex flex-col gap-8 px-10">
      <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
        {titulo}
      </h2>
      <ul className="flex flex-wrap gap-5">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-12 border border-secondary px-4 py-2 text-xl/6 font-medium text-neutral-1000"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
