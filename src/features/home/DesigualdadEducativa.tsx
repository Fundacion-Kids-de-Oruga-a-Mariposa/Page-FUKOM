import ContadorAnimado from "@/components/shared/ContadorAnimado";
import { home } from "@/content/home";

const { titulo, problema, respuesta, dato } = home.desigualdad;

export default function DesigualdadEducativa() {
  return (
    <section className="flex flex-col gap-4 bg-white px-6 lg:flex-row lg:items-start lg:gap-6 lg:p-10">
      <div className="rounded-24 lg:flex-1 lg:p-8">
        <div className="flex flex-col gap-4 lg:gap-5">
          <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
            {titulo}
          </h2>
          <div className="space-y-5 text-base/5 font-normal text-neutral-900 lg:space-y-9 lg:text-[28px]/9 lg:font-medium lg:text-[#858585]">
            <p>{problema}</p>
            <p>{respuesta}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-end gap-4 rounded-24 lg:flex-1 lg:gap-5 lg:self-stretch lg:p-8">
        <div className="flex h-41 items-center lg:h-72">
          <p className="font-heading text-[136px] font-extrabold leading-[normal] text-secondary lg:text-[240px]">
            <ContadorAnimado valor={dato.valor} />
          </p>
        </div>
        <p className="text-xl/6 font-medium text-neutral-1000 lg:text-[32px]/10 lg:font-semibold">
          {dato.descripcion}
        </p>
      </div>
    </section>
  );
}
