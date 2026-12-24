import Image from "next/image";
import Button from "@/components/ui/Button";
import { home } from "@/content/home";

const { titulo, accion } = home.final;

export default function LlamadoFinal() {
  return (
    <section data-fondo-footer="amarillo" className="bg-yellow-100 p-6 lg:p-10">
      <div className="relative flex h-87 flex-col justify-end overflow-clip rounded-24 p-6 lg:h-159">
        <Image
          src="/images/cta-final.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 1360px, 382px"
          className="object-cover"
        />
        <div className="relative flex flex-col items-start gap-5">
          <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[72px]/[86px]">
            {titulo}
          </h2>
          <Button
            variant="principal"
            href={accion.href}
            compactoEnMovil
            icon={
              <Image
                src="/icons/corazon.svg"
                alt=""
                width={17}
                height={16}
                className="h-3 w-auto lg:h-4"
              />
            }
          >
            {accion.texto}
          </Button>
        </div>
      </div>
    </section>
  );
}
