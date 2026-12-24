import { home } from "@/content/home";
import LlamadosCarrusel from "./LlamadosCarrusel";

const { contexto, tituloSeccion } = home.llamados;

export default function LlamadosAccion() {
  return (
    <div className="flex flex-col gap-6 lg:gap-16">
      <div className="flex flex-col items-start gap-4 px-6 lg:gap-3 lg:px-10">
        <p className="text-xl/6 font-medium text-neutral-1000 lg:text-[28px]/9 lg:text-neutral-800">
          {contexto}
        </p>
        <h2 className="font-heading text-[32px]/10 font-extrabold text-neutral-1000 lg:text-[56px]/16">
          {tituloSeccion}
        </h2>
      </div>
      <LlamadosCarrusel />
    </div>
  );
}
