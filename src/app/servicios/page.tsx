import Hero from "@/features/servicios/Hero";
import Contacto from "@/features/servicios/Contacto";
import Lista from "@/features/servicios/Lista";

export default function Servicios() {
  return (
    <main className="flex flex-col gap-16 pb-16">
      <Hero />
      <Lista />
      <Contacto />
    </main>
  );
}
