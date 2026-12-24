import Hero from "@/features/home/Hero";
import CarruselProgramas from "@/features/home/CarruselProgramas";
import DesigualdadEducativa from "@/features/home/DesigualdadEducativa";
import FraseDestacada from "@/features/home/FraseDestacada";
import ImpactoTerritorio from "@/features/home/ImpactoTerritorio";
import Metodologia from "@/features/home/Metodologia";
import Programas from "@/features/home/Programas";
import LlamadosAccion from "@/features/home/LlamadosAccion";
import LlamadoFinal from "@/features/home/LlamadoFinal";

export default function Home() {
  return (
    <main className="flex flex-col gap-10 lg:gap-16">
      <div>
        <Hero />
        <CarruselProgramas />
      </div>
      <DesigualdadEducativa />
      <FraseDestacada />
      <ImpactoTerritorio />
      <Metodologia />
      <Programas />
      <LlamadosAccion />
      <LlamadoFinal />
    </main>
  );
}
