import Image from "next/image";

type Personaje = { src: string; x: number; y: number; w: number; h: number };

function Escena({
  className,
  ancho,
  alto,
  onda,
  personajes,
}: {
  className: string;
  ancho: number;
  alto: number;
  onda: { src: string; ancho: number; alto: number };
  personajes: Personaje[];
}) {
  return (
    <div className={`relative w-full ${className}`}>
      <Image
        src={onda.src}
        alt=""
        width={onda.ancho}
        height={onda.alto}
        priority
        className="absolute bottom-0 left-0 h-auto w-full"
      />
      {personajes.map(({ src, x, y, w, h }) => (
        <Image
          key={src}
          src={src}
          alt=""
          width={w}
          height={h}
          priority
          unoptimized
          className="absolute object-cover"
          style={{
            left: `${(x / ancho) * 100}%`,
            top: `${(y / alto) * 100}%`,
            width: `${(w / ancho) * 100}%`,
            height: "auto",
            aspectRatio: `${w} / ${h}`,
          }}
        />
      ))}
    </div>
  );
}

const escritorio: Personaje[] = [
  { src: "/images/personajes/maya.png", x: 49, y: 28, w: 234, h: 298 },
  { src: "/images/personajes/santi.png", x: 395, y: 44, w: 230, h: 282 },
  { src: "/images/personajes/luna.png", x: 765, y: 64, w: 251, h: 315 },
  { src: "/images/personajes/leo.png", x: 1155, y: 73, w: 216, h: 298 },
];

// Móvil: solo Maya y Santi, medidas del diseño de 430px (región de 362px de alto).
const movil: Personaje[] = [
  { src: "/images/personajes/maya.png", x: 20, y: 45, w: 189.873, h: 241.211 },
  {
    src: "/images/personajes/santi.png",
    x: 210,
    y: 108,
    w: 186.443,
    h: 228.485,
  },
];

export default function OlaPersonajes() {
  return (
    <>
      <Escena
        className="aspect-430/362 lg:hidden"
        ancho={430}
        alto={362}
        onda={{
          src: "/images/inicio/onda-hero-movil.svg",
          ancho: 429,
          alto: 127,
        }}
        personajes={movil}
      />
      <Escena
        className="hidden aspect-1440/402.5 lg:block"
        ancho={1440}
        alto={402.5}
        onda={{ src: "/images/onda-transicion.svg", ancho: 1440, alto: 127.5 }}
        personajes={escritorio}
      />
    </>
  );
}
