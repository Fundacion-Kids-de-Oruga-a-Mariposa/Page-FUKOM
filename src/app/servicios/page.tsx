import Hero from "@/features/servicios/Hero";
import Contacto from "@/features/servicios/Contacto";
import Lista from "@/features/servicios/Lista";

export default function Servicios() {
  return (
    <main className="flex flex-col gap-10 pb-10 lg:gap-16 lg:pb-16">
      <Hero />
      <Lista />
      <Contacto />
    </main>
  );
}
