import { fukomEnLaMesa } from "@/content/fukom-en-la-mesa";

const { titulo, items } = fukomEnLaMesa.promueve;

export default function Promueve() {
  return (
    <section className="flex flex-col gap-4 px-6 lg:gap-8 lg:px-10">
      <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
        {titulo}
      </h2>
      <div className="-mr-6 overflow-x-auto pr-6 lg:mr-0 lg:overflow-visible lg:pr-0">
        <ul className="flex w-207 flex-wrap gap-4 lg:w-auto lg:gap-5">
          {items.map((item) => (
            <li
              key={item}
              className="rounded-12 border border-secondary px-4 py-2 text-sm/4 font-medium text-neutral-1000 lg:text-xl/6"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
