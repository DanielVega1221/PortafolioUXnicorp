# Activar Google Analytics 4 (GA4)

El sitio ya está **instrumentado**: los eventos se disparan a `window.gtag`
desde `src/lib/analytics.ts`. Solo falta crear la propiedad GA4 y cargar el ID.
Hasta entonces, todo es un no-op (no se carga ningún script de Google).

## 1. Crear la propiedad y el flujo

1. Entrá a https://analytics.google.com → **Administrar → Crear → Propiedad**.
2. Nombre: `UXnicorp` · Zona horaria: Argentina (GMT-3) · Moneda: ARS (o USD).
3. Creá un **flujo de datos Web**: `https://uxnicorp.com`.
4. Copiá el **ID de medición** (formato `G-XXXXXXXXXX`).

## 2. Cargar el ID

En Vercel → Project → Settings → Environment Variables, agregá:

```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

(replicá en Production, Preview y Development) y hacé un redeploy.

En local, copiá `.env.example` a `.env.local` y completá lo mismo.

## 3. Marcar las conversiones

El evento principal es **`generate_lead`**. En GA4:

**Administrar → Eventos → Marcar como evento clave** para:

| Evento | Cuándo se dispara |
|---|---|
| `generate_lead` | El formulario de contacto se envía con éxito |
| `whatsapp_click` | Click en cualquier WhatsApp (contacto, equipo, footer) |
| `email_click` | Click en el email de contacto |
| `ux_score_lead` | Alguien completa el UX Score y pide el análisis |
| `hero_cta_click` | CTA principal del hero |
| `service_cta_click` | "Pedir presupuesto" en páginas de servicio |

## 4. Conversiones con importe (opcional)

`generate_lead` acepta `value` y `currency`. Si querés estimar valor por lead,
se puede pasar desde el componente sin tocar la infraestructura.

## 5. Consentimiento (ya resuelto)

`src/app/layout.tsx` arranca en modo consentimiento `denied` (Consent Mode v2)
y `src/components/GoogleAnalytics.tsx` lo actualiza a `granted` cuando el
usuario acepta el banner. No hay que configurar nada extra.

## 6. Verificar

- GA4 → **Informes → Tiempo real**: navegá el sitio y confirmá que aparecés.
- **Administrar → DebugView** (con la extensión Google Analytics Debugger) para
  ver cada evento en vivo.
- Tras 24-48 h, los eventos aparecen en **Administrar → Eventos**.

> Nota: el segmento de tráfico proveniente de IA (ChatGPT, Perplexity, Gemini…)
> se documenta aparte en `docs/ga4-ai-segment.md`.
