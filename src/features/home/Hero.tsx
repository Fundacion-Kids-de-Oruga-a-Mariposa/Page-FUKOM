import Image from "next/image";
import Button from "@/components/ui/Button";
import OlaPersonajes from "./OlaPersonajes";
import { home } from "@/content/home";

const { saludo, titulo, descripcion, acciones } = home.hero;

export default function Hero() {
  return (
    <section className="px-6 pt-8 lg:px-0 lg:pt-1.5">
      <div className="flex flex-col items-center gap-6 lg:gap-10">
        <div className="flex flex-col items-center gap-4 text-center lg:gap-5">
          <p className="hidden whitespace-pre-wrap text-2xl/8 font-semibold text-neutral-800 lg:block">
            {saludo}
          </p>

          <h1 className="font-heading text-[40px]/12 font-extrabold text-neutral-1000 lg:text-[56px]/16">
            {titulo.antesDelCorazon}
            <Image
              src="/icons/corazon-titulo.svg"
              alt="O"
              width={35}
              height={40}
              className="inline-block h-7.5 w-auto -translate-y-1 align-middle lg:h-10 lg:-translate-y-1.5"
            />
            {titulo.despuesDelCorazon}
            <br />
            <span className="text-secondary">{titulo.resaltado}</span>
          </h1>

          <p className="text-base/5 font-medium text-neutral-800 lg:text-2xl/8">
            {descripcion}
          </p>
        </div>

        <div className="flex w-full items-start justify-center gap-3 lg:w-auto">
          {acciones.map((accion) => (
            <Button
              key={accion.texto}
              variant={accion.variante}
              href={accion.href}
              compactoEnMovil
              className={
                accion.variante === "principal"
                  ? "flex-1 justify-center lg:flex-none"
                  : ""
              }
              icon={
                accion.variante === "principal" ? (
                  <Image
                    src="/icons/corazon.svg"
                    alt=""
                    width={17}
                    height={16}
                    className="h-3 w-auto lg:h-4"
                  />
                ) : undefined
              }
            >
              {accion.texto}
              {accion.variante === "secundario" && (
                <Image
                  src="/icons/chevron.svg"
                  alt=""
                  width={6}
                  height={10}
                  className="-mr-px ml-px"
                />
              )}
            </Button>
          ))}
        </div>
      </div>

      <div className="-mx-6 lg:mx-0">
        <OlaPersonajes />
      </div>
    </section>
  );
}
