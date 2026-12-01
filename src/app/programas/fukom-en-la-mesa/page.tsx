import Hero from "@/features/fukom-en-la-mesa/Hero";
import QueEs from "@/features/fukom-en-la-mesa/QueEs";
import Pilares from "@/features/fukom-en-la-mesa/Pilares";
import Promueve from "@/features/fukom-en-la-mesa/Promueve";

export default function FukomEnLaMesa() {
  return (
    <main className="flex flex-col gap-16 pb-16">
      <Hero />
      <QueEs />
      <Pilares />
      <Promueve />
    </main>
  );
}
