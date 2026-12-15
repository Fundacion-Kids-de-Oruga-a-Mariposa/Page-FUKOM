import Image from "next/image";
import Button from "@/components/ui/Button";
import { home } from "@/content/home";

const { texto, accion } = home.frase;

export default function FraseDestacada() {
  return (
    <section>
      <div className="flex items-center bg-primary-100 px-6 py-8 lg:bg-primary-10 lg:py-5 lg:pl-10 lg:pr-24">
        <div className="flex flex-1 flex-col items-start justify-center gap-4 lg:gap-10 lg:p-2.5">
          <div className="w-full text-neutral-1000 lg:text-primary-400">
            <p
              aria-hidden="true"
              className="text-[40px]/[50px] font-semibold lg:text-[128px]/[135px] lg:font-bold"
            >
              ”
            </p>
            <p className="text-2xl/8 font-semibold lg:text-[40px]/[50px] lg:font-bold">
              {texto}
            </p>
          </div>
          <Button variant="secundario" href={accion.href} compactoEnMovil>
            {accion.texto}
            <Image
              src="/icons/chevron.svg"
              alt=""
              width={6}
              height={10}
              className="-mr-px ml-px"
            />
          </Button>
        </div>
      </div>
      <Image
        src="/images/inicio/onda-frase-movil.svg"
        alt=""
        width={430}
        height={127}
        className="block h-auto w-full lg:hidden"
      />
      <Image
        src="/images/onda-seccion.svg"
        alt=""
        width={1440}
        height={60}
        className="hidden h-auto w-full lg:block"
      />
    </section>
  );
}
