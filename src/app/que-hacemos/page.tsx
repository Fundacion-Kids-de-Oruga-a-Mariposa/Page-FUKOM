import Hero from "@/features/que-hacemos/Hero";
import Ecosistema from "@/features/que-hacemos/Ecosistema";
import Diferentes from "@/features/que-hacemos/Diferentes";
import Metodologia from "@/features/que-hacemos/Metodologia";
import Sabado from "@/features/que-hacemos/Sabado";
import Servicios from "@/features/que-hacemos/Servicios";

export default function QueHacemos() {
  return (
    <main className="flex flex-col gap-10 pb-10 lg:gap-16 lg:pb-16">
      <Hero />
      <Ecosistema />
      <Diferentes />
      <Metodologia />
      <Sabado />
      <Servicios />
    </main>
  );
}
