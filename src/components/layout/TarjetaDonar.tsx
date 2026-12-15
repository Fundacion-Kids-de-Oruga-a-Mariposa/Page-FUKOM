import Image from "next/image";
import Button from "@/components/ui/Button";

type TarjetaDonarProps = {
  alNavegar: () => void;
};

export default function TarjetaDonar({ alNavegar }: TarjetaDonarProps) {
  return (
    <div className="relative flex w-full shrink-0 flex-col items-center gap-4 rounded-24 bg-primary-200 p-6 lg:w-89.5 lg:py-14">
      <Image
        src="/images/oruga-manos.png"
        alt=""
        width={123}
        height={64}
        className="pointer-events-none absolute -top-10.5 left-1/2 hidden -translate-x-1/2 lg:block"
      />

      <p className="text-center font-heading text-2xl/7 font-extrabold lg:text-[28px]/8 text-neutral-1000">
        ¡AYÚDALOS A
        <br />
        ABRIR SUS ALAS!
      </p>

      <p className="text-center text-base/5 text-neutral-1000">
        Cada donación se convierte en educación, herramientas y oportunidades
        reales para nuestra comunidad
      </p>

      <Button
        href="/donaciones"
        onClick={alNavegar}
        icon={<Image src="/icons/corazon.svg" alt="" width={17} height={16} />}
      >
        Donar
      </Button>
    </div>
  );
}
