import Image from "next/image";
import Button from "@/components/ui/Button";
import { pintandoMiFuturo } from "@/content/pintando-mi-futuro";

const { titulo, donar, voluntario } = pintandoMiFuturo.cierre;

export default function Cierre() {
  return (
    <section
      data-fondo-footer="amarillo"
      className="bg-yellow-100 p-6 pb-16 lg:p-10"
    >
      <div className="relative flex h-87 flex-col lg:h-159 justify-end overflow-clip rounded-24 p-6">
        <Image
          src="/images/programas/placeholder.png"
          alt=""
          fill
          sizes="1360px"
          className="object-cover"
        />
        <div className="relative flex flex-col gap-5">
          <h2 className="font-heading text-[32px]/10 font-extrabold lg:text-[72px]/[86px] text-neutral-1000">
            {titulo}
          </h2>
          <div className="flex items-start gap-5">
            <Button
              variant="principal"
              href={donar.href}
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
              {donar.texto}
            </Button>
            <Button variant="secundario" href={voluntario.href} compactoEnMovil>
              {voluntario.texto}
              <Image src="/icons/chevron.svg" alt="" width={6} height={10} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
