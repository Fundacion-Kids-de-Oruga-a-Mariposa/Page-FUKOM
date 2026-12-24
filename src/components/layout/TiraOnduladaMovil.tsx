import Image from "next/image";

// Ondas del pie de página en móvil (Figma: "Onda de transición"). Los SVG
// están exportados ya recortados a 429px de ancho, la franja amarilla
// (429×90) va encima de la onda azul (429×127), alineada arriba a la izquierda.
export default function TiraOnduladaMovil() {
  return (
    <div className="relative -mt-px bg-(--fondo-tira,transparent) lg:hidden">
      <Image
        src="/images/footer/onda-movil-azul.svg"
        alt=""
        width={429}
        height={127}
        className="block h-auto w-full"
      />
      <Image
        src="/images/footer/onda-movil-amarilla.svg"
        alt=""
        width={429}
        height={90}
        className="absolute left-0 top-0 h-auto w-full"
      />
    </div>
  );
}
