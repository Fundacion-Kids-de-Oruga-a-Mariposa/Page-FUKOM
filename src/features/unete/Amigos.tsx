import Image from "next/image";
import Button from "@/components/ui/Button";
import { unete } from "@/content/unete";

const { titulo, descripcion, beneficiosTitulo, items } = unete.amigos;

const fondos = {
  verde: "bg-green-10",
  rojo: "bg-secondary-alpha-10",
  azul: "bg-primary-10",
  amarillo: "bg-yellow-alpha-10",
} as const;

export default function Amigos() {
  return (
    <section className="flex flex-col gap-10 p-10">
      <div className="flex flex-col gap-5">
        <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
          {titulo}
        </h2>
        <p className="text-[28px]/9 font-medium text-neutral-800">
          {descripcion}
        </p>
      </div>

      <ul className="grid grid-cols-4 gap-5">
        {items.map((item) => (
          <li
            key={item.titulo}
            className={`flex flex-col gap-5 rounded-24 p-6 text-neutral-1000 ${fondos[item.fondo]}`}
          >
            <h3 className="font-heading text-2xl/7 font-extrabold">
              {item.titulo.split(" ").map((palabra) => (
                <span key={palabra} className="block">
                  {palabra}
                </span>
              ))}
            </h3>
            <p className="whitespace-pre-line text-base/5">
              {item.descripcion}
            </p>
            <hr className="border-neutral-600" />
            <div className="flex flex-col gap-2.5">
              <h4 className="text-base/5 font-medium">{beneficiosTitulo}</h4>
              <ul className="flex flex-col gap-2.5">
                {item.beneficios.map((beneficio) => (
                  <li key={beneficio} className="flex gap-3">
                    <Image
                      src="/icons/check-oscuro.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="mt-0.5 shrink-0"
                    />
                    <span className="whitespace-pre-line text-base/5">
                      {beneficio}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto">
              <Button
                variant={item.boton.donar ? "principal" : "secundario"}
                href={item.boton.href}
                icon={
                  item.boton.donar ? (
                    <Image
                      src="/icons/corazon.svg"
                      alt=""
                      width={17}
                      height={16}
                    />
                  ) : undefined
                }
              >
                {item.boton.texto}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
