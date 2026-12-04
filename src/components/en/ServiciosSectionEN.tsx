import TransitionLink from "@/components/TransitionLink";
import { Globe, ShoppingCart, LayoutDashboard } from "lucide-react";
import { revealDelay } from "@/lib/reveal";

const SERVICIOS = [
  {
    icon: Globe,
    titulo: "Landing Page",
    desc: "Your online presence that actually converts.",
    color: "#F37AA6",
    bg: "rgba(243,122,166,0.08)",
  },
  {
    icon: ShoppingCart,
    titulo: "E-commerce",
    desc: "Your own store. No third-party commissions.",
    color: "#8b4fb8",
    bg: "rgba(224,166,216,0.15)",
  },
  {
    icon: LayoutDashboard,
    titulo: "Management System",
    desc: "Custom software for real problems.",
    color: "#3a7cc4",
    bg: "rgba(202,222,249,0.3)",
  },
];

export default function ServiciosSectionEN() {
  return (
    <section
      id="servicios"
      data-reveal-group
      className="px-6 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1156px]">

        <div className="reveal-item mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#974c67]">
            Services
          </p>
          <h2 className="mt-4 max-w-xl text-[2.1rem] font-extrabold leading-[0.97] tracking-[-0.05em] text-gray-900 md:text-[2.8rem] lg:text-[3.1rem]">
            Every project starts with your business,
            <br />
            not the design.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-gray-500">
            Before designing, we understand what your business needs. Design, development and copy in one team — no outsourcing.
          </p>
          <TransitionLink href="/en/servicios" className="mt-4 inline-block text-sm font-medium text-[#974c67] underline underline-offset-4 hover:text-[#974c67]">
            See pricing, timelines and what&apos;s included
          </TransitionLink>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {SERVICIOS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.titulo}
                className="reveal-item rounded-[1.5rem] p-7"
                style={{
                  background: s.bg,
                  border: "1px solid rgba(255,255,255,0.7)",
                  ...revealDelay(140 + i * 130),
                }}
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
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
