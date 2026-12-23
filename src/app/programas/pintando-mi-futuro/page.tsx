import Hero from "@/features/pintando-mi-futuro/Hero";
import QueEs from "@/features/pintando-mi-futuro/QueEs";
import Pilares from "@/features/pintando-mi-futuro/Pilares";
import ComoFunciona from "@/features/pintando-mi-futuro/ComoFunciona";
import Galeria from "@/features/pintando-mi-futuro/Galeria";
import Cierre from "@/features/pintando-mi-futuro/Cierre";

export default function PintandoMiFuturo() {
  return (
    <main className="flex flex-col gap-10 lg:gap-16">
      <Hero />
      <QueEs />
      <Pilares />
      <ComoFunciona />
      <Galeria />
      <Cierre />
    </main>
  );
}
