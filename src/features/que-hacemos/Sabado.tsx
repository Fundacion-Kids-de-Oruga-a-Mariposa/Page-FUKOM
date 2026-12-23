import Image from "next/image";
import { queHacemos } from "@/content/que-hacemos";

const { titulo, momentos, participantes, datos } = queHacemos.sabado;

export default function Sabado() {
  return (
    <section className="overflow-clip">
      <Image
        src="/images/que-hacemos/onda-ecosistema-movil.svg"
        alt=""
        width={1440}
        height={60}
        className="block h-15 w-360 max-w-none -scale-y-100 lg:hidden"
      />
      <Image
        src="/images/onda-programas.svg"
        alt=""
        width={1440}
        height={60}
        className="hidden h-auto w-full rotate-180 lg:block"
      />

      <div className="-mt-px flex flex-col gap-6 bg-yellow-alpha-10 px-6 py-7.5 lg:gap-10 lg:px-10 lg:pb-20 lg:pt-10">
        <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
          {titulo}
        </h2>

        <ol className="-mr-6 flex items-stretch gap-[19.142px] overflow-x-auto pr-6 lg:mr-0 lg:gap-5 lg:overflow-visible lg:pr-0">
          {momentos.map(({ numero, destacado, texto }) => (
            <li
              key={numero}
              className="flex w-[255.959px] shrink-0 flex-col gap-[16.408px] rounded-[27.346px] bg-white p-[21.877px] lg:w-auto lg:flex-1 lg:shrink lg:gap-5 lg:rounded-24 lg:p-6"
            >
              <span className="font-heading text-[40px]/10 font-extrabold text-secondary">
                {numero}
              </span>
              <p className="text-base/5 font-medium text-neutral-1000 lg:text-xl/6">
                <strong className="font-semibold lg:font-bold">
                  {destacado}
                </strong>{" "}
                {texto}
              </p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col lg:flex-row">
          <div className="flex h-75 w-full shrink-0 flex-col justify-center gap-4 rounded-t-24 bg-secondary-300 px-6 py-10 lg:h-auto lg:w-136 lg:rounded-l-24 lg:rounded-tr-none">
            <p className="font-heading text-[64px]/[76px] font-extrabold text-white lg:text-[120px]/30">
              {participantes.cifra}
            </p>
            <p className="pr-9 font-heading text-2xl/7 text-white lg:text-[28px]/8">
              {participantes.texto}
            </p>
          </div>

          <ul className="flex flex-col gap-5 rounded-b-24 bg-white px-6 py-10 lg:flex-1 lg:rounded-b-none lg:rounded-r-24 lg:p-10">
            {datos.map(({ etiqueta, texto, icono }, i) => (
              <li key={etiqueta} className="flex flex-col gap-5">
                {i > 0 && (
                  <Image
                    src="/images/que-hacemos/sabado/divisor.svg"
                    alt=""
                    width={774}
                    height={1}
                    className="h-px w-full object-fill"
                  />
                )}
                <div className="flex items-center gap-3">
                  <Image
                    src={icono}
                    alt=""
                    width={64}
                    height={64}
                    className="size-14 lg:size-16"
                  />
                  <div className="flex flex-1 flex-col gap-2 text-base/5 text-neutral-1000 lg:text-xl/6">
                    <p className="font-semibold">{etiqueta}</p>
                    <p className="font-medium">{texto}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
