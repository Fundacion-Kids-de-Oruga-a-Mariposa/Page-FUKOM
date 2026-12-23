import Image from "next/image";
import Link from "next/link";
import {
  columnasFooter,
  seccionesMenuMovil,
  type SeccionMenu,
} from "@/content/navegacion";
import { contacto, enlacesLegales, redes } from "@/content/contacto";
import TiraOndulada from "./TiraOndulada";
import TiraOnduladaMovil from "./TiraOnduladaMovil";

const subrayado =
  "underline decoration-from-font [text-underline-position:from-font]";

function GrupoNavegacion({ seccion }: { seccion: SeccionMenu }) {
  return (
    <div className="flex flex-col gap-2 lg:gap-2.5">
      <p className="font-heading text-base/5 font-extrabold text-neutral-1000 lg:text-2xl/7">
        {seccion.titulo}
      </p>
      <ul className="flex flex-col gap-2.5">
        {seccion.enlaces.map((enlace) => (
          <li key={enlace.texto}>
            <Link
              href={enlace.href}
              className="block text-sm/4 text-neutral-900 hover:font-medium hover:text-primary-600 hover:underline hover:decoration-from-font hover:[text-underline-position:from-font] lg:text-base/5"
            >
              {enlace.texto}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DatosContacto({ className }: { className: string }) {
  return (
    <div className={`${className} text-sm/4 text-neutral-1000 lg:text-base/5`}>
      <a href={`mailto:${contacto.correo}`}>
        <span className={`font-bold ${subrayado}`}>Correo</span>{" "}
        {contacto.correo}
      </a>
      <a href={`tel:${contacto.telefono.replace(/\D/g, "")}`}>
        <span className={`font-bold ${subrayado}`}>Teléfono</span>{" "}
        {contacto.telefono}
      </a>
    </div>
  );
}

export default function Footer() {
  return (
    <div className="relative mt-auto">
      <div className="-mt-px hidden lg:block">
        <TiraOndulada />
      </div>
      <TiraOnduladaMovil />
      <footer className="relative -mt-px bg-primary p-6 lg:p-12">
        <div className="mx-auto flex max-w-336 flex-col gap-6 rounded-24 bg-white p-5 lg:gap-7 lg:px-12 lg:pb-7 lg:pt-10">
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-stretch lg:gap-0">
            <div className="contents lg:flex lg:flex-1 lg:flex-col lg:gap-4">
              <Link href="/">
                <Image
                  src="/images/logo-fukom.png"
                  alt="FUKOM, ir al inicio"
                  width={200}
                  height={92}
                />
              </Link>

              <ul className="flex gap-2">
                {redes.map((red) => (
                  <li key={red.nombre}>
                    <Link
                      href={red.href}
                      aria-label={red.nombre}
                      className="flex size-12 items-center justify-center rounded-12 ring-1 ring-inset ring-neutral-1000"
                    >
                      <Image src={red.icono} alt="" width={18} height={18} />
                    </Link>
                  </li>
                ))}
              </ul>

              <DatosContacto className="hidden flex-col gap-1 lg:flex" />
            </div>

            <div className="grid w-full grid-cols-2 gap-4 lg:hidden">
              {seccionesMenuMovil.map((seccion) => (
                <GrupoNavegacion key={seccion.titulo} seccion={seccion} />
              ))}
            </div>

            {columnasFooter.map((columna, indice) => (
              <div
                key={indice}
                className="hidden flex-1 flex-col gap-6 lg:flex"
              >
                {columna.map((seccion) => (
                  <GrupoNavegacion key={seccion.titulo} seccion={seccion} />
                ))}
              </div>
            ))}

            <div className="flex w-full flex-col gap-2 lg:flex-1 lg:gap-2.5">
              <p className="font-heading text-base/5 font-extrabold text-neutral-1000 lg:text-2xl/7">
                Encuéntranos
              </p>
              <div className="h-28.5 rounded-12 ring-1 ring-inset ring-neutral-100 lg:h-33.75" />
              <p className="text-sm/4 text-neutral-600">{contacto.direccion}</p>
              <DatosContacto className="mt-2 flex flex-col gap-2 lg:hidden" />
              <Link
                href="#"
                className="mt-2 flex w-78 items-center gap-3 self-center rounded-12 bg-white px-5 py-3 text-base/5 font-medium text-neutral-1000 ring-1 ring-inset ring-neutral-1000 hover:bg-neutral-100 lg:mt-0 lg:w-auto lg:self-stretch"
              >
                <span className={`flex-1 ${subrayado}`}>
                  Transparencia, documentos e informes
                </span>
                <Image
                  src="/icons/chevron.svg"
                  alt=""
                  width={6}
                  height={10}
                  className="lg:hidden"
                />
                <Image
                  src="/icons/flecha.svg"
                  alt=""
                  width={11}
                  height={10}
                  className="hidden lg:block"
                />
              </Link>
            </div>
          </div>

          <div className="h-px bg-neutral-100" />

          <div className="flex flex-col gap-2 text-sm/4 text-neutral-800 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-y-4 lg:text-neutral-600">
            <p>
              © {new Date().getFullYear()} FUKOM – Fundación Kids de Oruga a
              Mariposa · NIT {contacto.nit}
            </p>
            <ul className="flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:items-center lg:gap-5">
              {enlacesLegales.map((enlace) => (
                <li key={enlace.texto}>
                  <Link href={enlace.href} className={subrayado}>
                    {enlace.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
