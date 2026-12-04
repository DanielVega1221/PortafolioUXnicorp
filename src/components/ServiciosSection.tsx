import TransitionLink from "@/components/TransitionLink";
import { Globe, ShoppingCart, LayoutDashboard } from "lucide-react";
import { revealDelay } from "@/lib/reveal";

const SERVICIOS = [
  {
    icon: Globe,
    titulo: "Landing Page",
    desc: "Tu presencia online que realmente convierte.",
    href: "/servicios/landing-page",
    color: "#F37AA6",
    bg: "rgba(243,122,166,0.08)",
  },
  {
    icon: ShoppingCart,
    titulo: "E-commerce",
    desc: "Tienda propia. Sin comisiones de plataforma.",
    href: "/servicios/ecommerce",
    color: "#8b4fb8",
    bg: "rgba(224,166,216,0.15)",
  },
  {
    icon: LayoutDashboard,
    titulo: "Sistema de Gestión",
    desc: "Software a medida para problemas reales.",
    href: "/servicios/sistemas-apps",
    color: "#3a7cc4",
    bg: "rgba(202,222,249,0.3)",
  },
];

export default function ServiciosSection() {
  return (
    <section
      id="servicios"
      data-reveal-group
      className="px-6 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1156px]">

        <div className="reveal-item mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#974c67]">
            Servicios
          </p>
          <h2 className="mt-4 max-w-xl text-[2.1rem] font-extrabold leading-[0.97] tracking-[-0.05em] text-gray-900 md:text-[2.8rem] lg:text-[3.1rem]">
            Cada proyecto empieza por el negocio,
            <br />
            no por el diseño.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-gray-500">
            Antes de diseñar, entendemos qué necesita tu negocio. Diseño, desarrollo y copy en un solo equipo — sin tercerizar nada.
          </p>
          <TransitionLink href="/servicios" className="mt-4 inline-block text-sm font-medium text-[#974c67] underline underline-offset-4 hover:text-[#974c67]">
            Ver precios, tiempos y qué incluye cada uno
          </TransitionLink>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {SERVICIOS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.titulo}
                className="reveal-item group rounded-[1.5rem]"
                style={{
                  background: s.bg,
                  border: "1px solid rgba(255,255,255,0.7)",
                  ...revealDelay(140 + i * 130),
                }}
              >
                <TransitionLink
                  href={s.href}
                  className="flex h-full flex-col p-7 transition-shadow hover:shadow-[0_18px_60px_-30px_rgba(17,17,17,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F37AA6]/60 focus-visible:ring-offset-2"
                  aria-label={`Ver ${s.titulo.toLowerCase()}`}
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: "rgba(255,255,255,0.7)" }}>
                    <Icon size={22} style={{ color: s.color }} />
                  </div>
                  <h3 className="text-[1.15rem] font-bold tracking-tight text-gray-900">
                    {s.titulo}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-gray-500">
                    {s.desc}
                  </p>
                  <span className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#974c67]">
                    Ver detalles
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">›</span>
                  </span>
                </TransitionLink>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
