import Hero from "@/features/unete/Hero";
import Amigos from "@/features/unete/Amigos";
import Apadrina from "@/features/unete/Apadrina";
import Perfiles from "@/features/unete/Perfiles";
import Contacto from "@/features/unete/Contacto";

export default function Unete() {
  return (
    <main className="flex flex-col gap-16 pb-16">
      <Hero />
      <Amigos />
      <Apadrina />
      <Perfiles />
      <Contacto />
    </main>
  );
}
