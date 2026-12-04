/**
 * Bloque de datos estructurados JSON-LD.
 *
 * Debe ser un `<script>` plano y NO `next/script`: el segundo inyecta los
 * scripts inline desde el cliente (estrategia afterInteractive), por lo que los
 * datos estructurados quedarían ausentes del HTML server-rendered que leen los
 * crawlers que no ejecutan JS (Bing, crawlers de IA, validadores). Un `<script>`
 * plano sí se renderiza en el servidor y viaja en el HTML inicial.
 *
 * El `<` se escapa como `\u003c` para que un texto con `</script>` no cierre
 * el bloque antes de tiempo. Sigue siendo JSON válido y los crawlers lo leen
 * igual.
 */
function serialize(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function JsonLd({
  id,
  data,
}: {
  id?: string;
  data: unknown;
}) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialize(data) }}
    />
  );
}
