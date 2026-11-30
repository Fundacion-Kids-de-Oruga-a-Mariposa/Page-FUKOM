import Hero from "@/features/pintando-mi-futuro/Hero";
import QueEs from "@/features/pintando-mi-futuro/QueEs";
import Pilares from "@/features/pintando-mi-futuro/Pilares";

export default function PintandoMiFuturo() {
  return (
    <main className="flex flex-col gap-16 pb-16">
      <Hero />
      <QueEs />
      <Pilares />
    </main>
  );
}
