import Image from "next/image";
import { servicios } from "@/content/servicios";
import FormularioContacto from "@/components/shared/FormularioContacto";

const { titulo, descripcion, formulario } = servicios.contacto;

export default function Contacto() {
  return (
    <section className="flex flex-col gap-4 px-6 lg:flex-row lg:items-end lg:gap-15 lg:p-10">
      <div className="contents lg:flex lg:flex-1 lg:flex-col lg:gap-8">
        <div className="relative mx-auto h-84.25 w-[350.48px] overflow-clip lg:hidden">
          <Image
            src="/images/aliados/invitacion/suelo.svg"
            alt=""
            width={345}
            height={204}
            className="absolute left-0 top-[148.28px] h-[172.544px] w-[291.168px]"
          />
          <Image
            src="/images/servicios/luna.svg"
            alt=""
            width={188}
            height={261}
            className="absolute left-[99.8px] top-[81.95px] h-[222.194px] w-[160.3px] max-w-none"
          />
          <Image
            src="/images/servicios/mariposa.svg"
            alt=""
            width={91}
            height={86}
            className="absolute left-[7.62px] top-[39.2px] h-[72.305px] w-[76.477px] max-w-none rotate-[29.34deg]"
          />
          <Image
            src="/images/servicios/corazon.svg"
            alt=""
            width={53}
            height={61}
            className="absolute left-[305.82px] top-[183.32px] h-[51.224px] w-[44.484px]"
          />
        </div>

        <div className="relative hidden h-[398.913px] w-[414.869px] overflow-clip lg:block">
          <Image
            src="/images/aliados/invitacion/suelo.svg"
            alt=""
            width={345}
            height={204}
            className="absolute left-0 top-[175.52px] h-[204.243px] w-[344.661px]"
          />
          <div className="absolute left-[76.59px] top-[79.78px] flex h-[293.6px] w-[229.774px] items-center overflow-clip px-[36.7px]">
            <Image
              src="/images/servicios/luna.svg"
              alt=""
              width={188}
              height={261}
              className="h-[261.016px] w-[188.287px] max-w-none shrink-0"
            />
          </div>
          <Image
            src="/images/servicios/mariposa.svg"
            alt=""
            width={91}
            height={86}
            className="absolute left-2.25 top-[42.5px] h-[85.589px] w-[90.527px] max-w-none rotate-28"
          />
          <Image
            src="/images/servicios/corazon.svg"
            alt=""
            width={53}
            height={61}
            className="absolute left-90.5 top-[212.5px] h-[60.635px] w-[52.656px]"
          />
        </div>

        <div className="contents lg:flex lg:flex-col lg:gap-6">
          <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
            {titulo}
          </h2>
          <p className="text-base/5 text-neutral-1000 lg:text-2xl/8 lg:font-medium lg:text-[#858585]">
            {descripcion}
          </p>
        </div>
      </div>

      <FormularioContacto formulario={formulario} prefijo="servicio" />
    </section>
  );
}
