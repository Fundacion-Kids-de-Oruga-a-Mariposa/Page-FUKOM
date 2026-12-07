import Image from "next/image";
import { unete } from "@/content/unete";
import FormularioUnete from "@/features/unete/FormularioUnete";

const { titulo, descripcion } = unete.contacto;

export default function Contacto() {
  return (
    <section id="formulario" className="flex items-end gap-15 p-10">
      <div className="flex flex-1 flex-col gap-8">
        <Image
          src="/images/unete/ninos.svg"
          alt=""
          width={626}
          height={316}
          className="h-auto w-full"
        />

        <div className="flex flex-col gap-6">
          <h2 className="font-heading text-[56px]/16 font-extrabold text-neutral-1000">
            {titulo}
          </h2>
          <p className="whitespace-pre-line text-2xl/8 font-medium text-neutral-800">
            {descripcion}
          </p>
        </div>
      </div>

      <FormularioUnete />
    </section>
  );
}
