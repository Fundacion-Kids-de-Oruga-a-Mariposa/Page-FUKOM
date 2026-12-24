import Hero from "@/features/fukom-vida/Hero";
import QueEs from "@/features/fukom-vida/QueEs";
import Pilares from "@/features/fukom-vida/Pilares";
import Promueve from "@/features/fukom-vida/Promueve";
import ComoFunciona from "@/features/fukom-vida/ComoFunciona";
import Cierre from "@/features/fukom-vida/Cierre";

export default function FukomVida() {
  return (
    <main className="flex flex-col gap-10 lg:gap-16">
      <Hero />
      <QueEs />
      <Pilares />
      <Promueve />
      <ComoFunciona />
      <Cierre />
    </main>
  );
}
