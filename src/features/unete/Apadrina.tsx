import Image from "next/image";
import { unete } from "@/content/unete";

const { titulo, descripcion, aporteTitulo, tarjetas, recibes } = unete.apadrina;

const colores = {
  rojo: { fondo: "bg-secondary-alpha-10", punto: "bg-secondary" },
  verde: { fondo: "bg-green-10", punto: "bg-green" },
  amarillo: { fondo: "bg-yellow-alpha-10", punto: "bg-yellow-100" },
} as const;

export default function Apadrina() {
  return (
    <section>
      <Image
        src="/images/aliados/onda-contribucion.svg"
        alt=""
        width={1440}
        height={60}
        className="block h-auto w-full -scale-y-100"
      />

      <div className="-mt-px flex flex-col gap-10 bg-primary-10 px-10 pb-20 pt-10 text-neutral-1000">
        <div className="flex flex-col gap-5">
          <h2 className="font-heading text-[56px]/16 font-extrabold">
            {titulo}
          </h2>
          <p className="text-[28px]/9 font-medium text-neutral-800">
            {descripcion}
          </p>
        </div>

        <ul className="grid grid-cols-3 gap-5">
          {tarjetas.map((tarjeta, indice) => (
            <li
              key={indice}
              className="flex flex-col gap-4 rounded-24 bg-white p-6"
            >
              <h3 className="font-heading text-[32px]/10 font-extrabold">
                {tarjeta.titulo}
              </h3>
              <div className="flex flex-col gap-2.5">
                <p className="text-base/5 font-medium">{aporteTitulo}</p>
                <ul className="flex flex-col gap-2.5">
                  {tarjeta.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`mt-[9px] size-2 shrink-0 rounded-full ${colores[tarjeta.color].punto}`}
                      />
                      <span className="whitespace-pre-line text-base/5">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`mt-auto flex flex-col rounded-16 p-4 ${colores[tarjeta.color].fondo}`}
              >
                <p className="text-base/5">{tarjeta.aporte.etiqueta}</p>
                <p className="font-heading text-[32px]/9 font-extrabold">
                  {tarjeta.aporte.cop}
                </p>
                <p className="font-heading text-2xl/[25px] font-extrabold">
                  {tarjeta.aporte.usd}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="font-heading text-[40px]/12 font-extrabold">
          {recibes.titulo}
        </h3>

        <ol className="grid grid-cols-4 gap-5">
          {recibes.items.map((item) => (
            <li
              key={item.numero}
              className="flex flex-col gap-3 rounded-24 bg-white p-6 shadow-[0px_1px_6px_1px_rgba(0,0,0,0.2),0px_0px_0px_1px_rgba(0,0,0,0.08)]"
            >
              <span className="font-heading text-[40px]/12 font-extrabold text-primary">
                {item.numero}
              </span>
              <h4 className="whitespace-pre-line font-heading text-[22px]/[23px] font-extrabold">
                {item.titulo}
              </h4>
              <p className="whitespace-pre-line text-sm/[23px] text-neutral-800">
                {item.descripcion}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <Image
        src="/images/onda-seccion.svg"
        alt=""
        width={1440}
        height={60}
        className="block h-auto w-full"
      />
    </section>
  );
}
