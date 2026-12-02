import Hero from "@/features/fukom-vida/Hero";
import QueEs from "@/features/fukom-vida/QueEs";
import Pilares from "@/features/fukom-vida/Pilares";
import Promueve from "@/features/fukom-vida/Promueve";

export default function FukomVida() {
  return (
    <main className="flex flex-col gap-16 pb-16">
      <Hero />
      <QueEs />
      <Pilares />
      <Promueve />
    </main>
  );
}
