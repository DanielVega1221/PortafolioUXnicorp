import { CurrencyProvider } from "@/app/_shared/servicios/CurrencyProvider";

export default function ServiciosLayout({ children }: { children: React.ReactNode }) {
  return <CurrencyProvider>{children}</CurrencyProvider>;
}
