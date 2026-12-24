import Hero from "@/features/aliados/Hero";
import NuestrosAliados from "@/features/aliados/NuestrosAliados";
import Destacado from "@/features/aliados/Destacado";
import Beneficios from "@/features/aliados/Beneficios";
import Contribucion from "@/features/aliados/Contribucion";
import Solicitud from "@/features/aliados/Solicitud";

export default function AliadosEstrategicos() {
  return (
    <main className="flex flex-col gap-10 pb-10 lg:gap-16 lg:pb-16">
      <Hero />
      <div className="flex flex-col gap-4 lg:gap-16">
        <NuestrosAliados />
        <Destacado />
      </div>
      <Beneficios />
      <Contribucion />
      <Solicitud />
    </main>
  );
}
