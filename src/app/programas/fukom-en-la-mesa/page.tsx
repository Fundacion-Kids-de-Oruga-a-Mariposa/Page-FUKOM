import Hero from "@/features/fukom-en-la-mesa/Hero";
import QueEs from "@/features/fukom-en-la-mesa/QueEs";
import Pilares from "@/features/fukom-en-la-mesa/Pilares";
import Promueve from "@/features/fukom-en-la-mesa/Promueve";
import ComoFunciona from "@/features/fukom-en-la-mesa/ComoFunciona";
import Cierre from "@/features/fukom-en-la-mesa/Cierre";

export default function FukomEnLaMesa() {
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
