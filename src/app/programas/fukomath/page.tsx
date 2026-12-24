import Hero from "@/features/fukomath/Hero";
import QueEs from "@/features/fukomath/QueEs";
import Promueve from "@/features/fukomath/Promueve";
import Cierre from "@/features/fukomath/Cierre";

export default function Fukomath() {
  return (
    <main className="flex flex-col gap-10 lg:gap-16">
      <Hero />
      <QueEs />
      <Promueve />
      <Cierre />
    </main>
  );
}
