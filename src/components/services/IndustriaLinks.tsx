import TransitionLink from "@/components/TransitionLink";

export type Industria = {
  es: string;
  en: string;
  esNombre: string;
  enNombre: string;
  esTagline: string;
  enTagline: string;
};

export const INDUSTRIAS: Industria[] = [
  {
    es: "restaurantes",
    en: "restaurants",
    esNombre: "Restaurantes",
    enNombre: "Restaurants",
    esTagline: "Reservas, menú digital, stock y facturación",
    enTagline: "Reservations, digital menu, inventory, billing",
  },
  {
    es: "construccion",
    en: "construction",
    esNombre: "Constructoras",
    enNombre: "Construction",
    esTagline: "Obras, presupuestos, compras y certificaciones",
    enTagline: "Project tracking, budgets, suppliers, documentation",
  },
  {
    es: "clinicas",
    en: "clinics",
    esNombre: "Clínicas",
    enNombre: "Clinics",
    esTagline: "Turnos, historia clínica, obras sociales y facturación",
    enTagline: "Appointments, medical records, billing, patients",
  },
  {
    es: "inmobiliarias",
    en: "real-estate",
    esNombre: "Inmobiliarias",
    enNombre: "Real Estate",
    esTagline: "Propiedades, contratos, clientes y cobranzas",
    enTagline: "Property listings, contracts, clients, billing",
  },
  {
    es: "gimnasios",
    en: "gyms",
    esNombre: "Gimnasios",
    enNombre: "Gyms",
    esTagline: "Membresías, clases, asistencias y cobros",
    enTagline: "Memberships, classes, attendance, billing",
  },
  {
    es: "veterinarias",
    en: "veterinary",
    esNombre: "Veterinarias",
    enNombre: "Veterinary",
    esTagline: "Turnos, mascotas, vacunas e historial clínico",
    enTagline: "Appointments, pets, vaccines, history",
  },
  {
    es: "talleres",
    en: "auto-repair",
    esNombre: "Talleres",
    enNombre: "Auto Repair",
    esTagline: "Órdenes de trabajo, vehículos, repuestos y presupuestos",
    enTagline: "Work orders, vehicles, parts, quotes",
  },
  {
    es: "dentistas",
    en: "dental",
    esNombre: "Dentistas",
    enNombre: "Dental",
    esTagline: "Turnos, tratamientos, radiografías y facturación",
    enTagline: "Appointments, treatments, x-rays, billing",
  },
  {
    es: "hoteles",
    en: "hotels",
    esNombre: "Hoteles",
    enNombre: "Hotels",
    esTagline: "Reservas, habitaciones, check-in/out y facturación",
    enTagline: "Bookings, rooms, check-in/out, billing",
  },
  {
    es: "nutricionistas",
    en: "nutritionists",
    esNombre: "Nutricionistas",
    enNombre: "Nutritionists",
    esTagline: "Pacientes, planes, evolución y consultas",
    enTagline: "Patients, plans, progress, consultations",
  },
  {
    es: "estudios-juridicos",
    en: "law-firms",
    esNombre: "Estudios Jurídicos",
    enNombre: "Law Firms",
    esTagline: "Expedientes, clientes, vencimientos y documentación",
    enTagline: "Cases, clients, deadlines, documents",
  },
  {
    es: "ferreterias",
    en: "hardware-stores",
    esNombre: "Ferreterías",
    enNombre: "Hardware Stores",
    esTagline: "Stock, proveedores, ventas y alertas de reposición",
    enTagline: "Stock, suppliers, sales, alerts",
  },
  {
    es: "concesionarias",
    en: "car-dealerships",
    esNombre: "Concesionarias",
    enNombre: "Car Dealerships",
    esTagline: "Unidades, ventas, clientes y financiación",
    enTagline: "Units, sales, clients, financing",
  },
];

const content = {
  es: {
    label: "Soluciones por rubro",
    hrefBase: "/servicios/sistemas-gestion",
  },
  en: {
    label: "Industry solutions",
    hrefBase: "/en/servicios/management-systems",
  },
} as const;

export default function IndustriaLinks({ locale }: { locale: "es" | "en" }) {
  const { label, hrefBase } = content[locale];

  return (
    <nav aria-label={label} className="industry-links">
      <p className="industry-links__label">{label}</p>
      <ul className="industry-links__list">
        {INDUSTRIAS.map((i) => (
          <li key={i[locale]}>
            <TransitionLink href={`${hrefBase}/${i[locale]}`} className="industry-row">
              <span className="industry-row__text">
                <span className="industry-row__name">{locale === "es" ? i.esNombre : i.enNombre}</span>
                <span className="industry-row__tagline">{locale === "es" ? i.esTagline : i.enTagline}</span>
              </span>
              <span className="industry-row__arrow" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3 7h8M8 4l3 3-3 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
