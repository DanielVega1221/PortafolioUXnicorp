import { HeroNavbar } from "@/components/hero/HeroNavbar";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { SelectionHighlight } from "@/components/hero/SelectionHighlight";
import { GA_EVENTS } from "@/lib/analytics";

const NAV_LINKS = [
  { label: "Servicios", href: "/servicios" },
  { label: "Casos", href: "/casos" },
  { label: "Blog", href: "/blog" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "UX Score", href: "/ux-score" },
];

const HERO_POINTS = [
  "Presupuestos claros desde el inicio",
  "Hablás directamente con quienes construyen",
  "Webs y sistemas pensados para tu negocio y objetivos reales",
];

const VISUAL_BADGES = [
  {
    label: "Diseño",
    angle: "-42deg",
    counterAngle: "42deg",
    radius: "184px",
    duration: "30s",
  },
  {
    label: "Código",
    angle: "78deg",
    counterAngle: "-78deg",
    radius: "188px",
    duration: "30s",
  },
  {
    label: "Estrategia",
    angle: "198deg",
    counterAngle: "-198deg",
    radius: "178px",
    duration: "30s",
  },
];

export default function Hero() {
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-6">
        <HeroNavbar links={NAV_LINKS} />
      </div>

      <section className="relative overflow-hidden pt-[96px] md:pt-[96px] min-h-[100svh] md:min-h-0 flex flex-col md:block">
        <div className="relative z-10 mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-8 px-6 pb-16 pt-8 flex-1 md:flex-none md:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.8fr)] md:gap-8 md:px-8 md:pb-4 md:pt-2">
          <div className="flex max-w-[38rem] flex-col justify-center gap-4 md:gap-3.5">
            <div className="inline-flex w-fit items-center rounded-full border border-[#F37AA6]/40 bg-[#F37AA6]/10 px-3.5 py-1.5 text-[0.8rem] font-semibold tracking-wide text-gray-800">
              Hablás directamente con quienes construyen.
            </div>
            <h1 className="text-[2.65rem] font-extrabold leading-[0.94] tracking-[-0.06em] text-gray-900 md:text-[3.85rem]">
              Diseñamos y desarrollamos
              <br />
              webs pensadas
              <br />
              <SelectionHighlight color="#E0608A">para el negocio detrás.</SelectionHighlight>
            </h1>

            <p className="max-w-[31rem] text-[0.98rem] leading-relaxed text-gray-600 md:text-[1.02rem]">
              Pensamos el negocio antes de abrir el editor. Entendemos tu rubro, proponemos soluciones reales y construimos webs y sistemas que generan consultas y resuelven lo que realmente necesitás.
            </p>

            <ul className="grid gap-1.5 text-[0.9rem] text-gray-600">
              {HERO_POINTS.map((item, idx) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F37AA6]" />
                  {idx === 2 ? "Webs y sistemas pensados para tu negocio y objetivos reales" : item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#contacto"
                data-ga-event={GA_EVENTS.heroCta}
                data-ga-conversion=""
                data-ga-params='{"location":"hero"}'
                className="rounded-full bg-[#F37AA6] px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-md transition-colors hover:bg-[#e0658f]"
              >
                Hablemos sobre tu proyecto
              </a>
            </div>

            <div className="inline-flex w-fit items-center gap-3 rounded-full border border-white/60 bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
              <span className="flex -space-x-2">
                {["bg-[#F37AA6]", "bg-[#E0A6D8]", "bg-[#CADEF9]"].map((color, index) => (
                  <span key={index} className={`h-6 w-6 rounded-full border-2 border-white ${color}`} />
                ))}
              </span>
              <p className="text-[0.78rem] leading-tight text-gray-600">
                <span className="font-semibold text-gray-800">Hablás directamente con quienes construyen.</span>
                <br />
                Argentina · 100% remoto
              </p>
            </div>
          </div>

          <HeroVisual badges={VISUAL_BADGES} />
        </div>
      </section>
    </>
  );
}
