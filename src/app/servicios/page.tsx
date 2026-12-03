import Hero from "@/features/servicios/Hero";
import Lista from "@/features/servicios/Lista";

export default function Servicios() {
  return (
    <main className="flex flex-col gap-16 pb-16">
      <Hero />
      <Lista />
    </main>
  );
}
