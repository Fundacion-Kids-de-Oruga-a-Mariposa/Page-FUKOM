"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import MenuNavegacion from "@/components/layout/MenuNavegacion";
import TarjetaDonar from "@/components/layout/TarjetaDonar";

export default function Header() {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!abierto) return;

    const cerrarConEscape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAbierto(false);
    };

    document.addEventListener("keydown", cerrarConEscape);
    return () => document.removeEventListener("keydown", cerrarConEscape);
  }, [abierto]);

  return (
    <header className="relative z-50">
      {abierto && (
        <div
          className="fixed inset-0 backdrop-blur-[10px]"
          onClick={() => setAbierto(false)}
          aria-hidden="true"
        />
      )}

      <div className="relative flex items-center justify-between bg-white px-4 py-3 lg:px-10">
        <Link href="/">
          <Image
            src="/images/logo-fukom.png"
            alt="FUKOM, ir al inicio"
            width={152}
            height={70}
            className="h-auto w-26.5 lg:w-38"
          />
        </Link>

        <div className="flex items-center gap-2">
          <Button variant="terciario" href="/unete" compactoEnMovil>
            Únete
          </Button>
          <Button
            variant="principal"
            href="/donaciones"
            compactoEnMovil
            icon={
              <Image
                src="/icons/corazon.svg"
                alt=""
                width={17}
                height={16}
                className="h-3 w-auto lg:h-4"
              />
            }
          >
            Donar
          </Button>
          <div className="hidden lg:block">
            <Button
              variant="secundario"
              onClick={() => setAbierto(!abierto)}
              ariaExpanded={abierto}
              ariaControls="menu-principal"
            >
              {abierto ? "Cerrar" : "Menú"}
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setAbierto(!abierto)}
            aria-expanded={abierto}
            aria-controls="menu-principal"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="flex size-12 cursor-pointer items-center justify-center rounded-12 ring-1 ring-inset ring-neutral-1000 hover:bg-neutral-100 lg:hidden"
          >
            <Image
              src={
                abierto ? "/icons/cerrar.svg" : "/icons/menu-hamburguesa.svg"
              }
              alt=""
              width={14}
              height={14}
            />
          </button>
        </div>
      </div>

      {abierto && (
        <div
          id="menu-principal"
          className="absolute left-0 top-full flex w-full flex-col gap-16 rounded-b-24 bg-[url('/images/menu-fondo.png')] bg-cover bg-bottom px-10 py-8 shadow-[0px_2px_6px_0px_rgba(7,22,43,0.27)] lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:py-12 xl:px-24"
        >
          <div className="absolute inset-0 rounded-b-24 bg-primary-100/15" />
          <MenuNavegacion alNavegar={() => setAbierto(false)} />
          <TarjetaDonar alNavegar={() => setAbierto(false)} />
        </div>
      )}
    </header>
  );
}
