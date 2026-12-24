import Image from "next/image";
import { queHacemos } from "@/content/que-hacemos";

export default function Diferentes() {
  const { titulo, items } = queHacemos.diferentes;

  return (
    <section className="flex flex-col gap-2.5 bg-primary-10 px-8.5 py-7.5 lg:gap-6 lg:p-10">
      <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16 lg:text-[#000000]">
        {titulo}
      </h2>
      <ul className="-mr-8.5 flex gap-[19.142px] overflow-x-auto pr-8.5 lg:mr-0 lg:gap-5 lg:overflow-visible lg:pr-0">
        {items.map((item) => (
          <li
            key={item.texto}
            className="flex w-67.5 shrink-0 flex-col gap-[16.408px] rounded-[27.346px] bg-white p-[21.877px] lg:w-auto lg:flex-1 lg:shrink lg:gap-5"
          >
            <Image
              src={item.icono}
              alt=""
              width={item.ancho}
              height={56}
              className="h-12.5 w-auto object-contain object-left lg:h-14"
            />
            <p className="font-heading text-xl/6 text-neutral-1000 lg:text-2xl/7">
              {item.texto}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
