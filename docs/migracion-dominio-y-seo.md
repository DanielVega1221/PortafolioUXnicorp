# Migrar el sitio a `uxnicorp.com`

Guía paso a paso para publicar el sitio en el dominio nuevo, dejarlo indexado y
empezar a construir presencia en el rubro tech.

**Escenario:**

| Pieza | Dónde |
|---|---|
| Registrador | Donweb |
| DNS | Cloudflare (plan Free) |
| Hosting | Vercel |
| Certificado SSL | Vercel (gratis, automático) |
| Mails del formulario | Resend |
| Dominio viejo `.com.ar` | Se deja vencer, **sin 301** |

**Canónico:** `https://uxnicorp.com` (sin `www`). Todo el código ya apunta ahí:
canonical, hreflang, sitemap, JSON-LD y `llms.txt`.

**Costos mensuales de la infraestructura:**

| Servicio | Plan | Costo |
|---|---|---|
| Cloudflare (DNS + Turnstile) | Free | USD 0 |
| Vercel | Pro | USD 20 |
| Resend | Free (3.000 mails/mes) | USD 0 |
| Google Analytics / Search Console | — | USD 0 |

> El plan **Hobby** de Vercel es solo para uso personal no comercial. Un sitio de
> empresa corresponde a **Pro**, que además incluye más ancho de banda y logs.

**Tiempo estimado:** 1 a 2 h de migración + 2 a 3 h de perfiles y buscadores + 24-48 h de propagación DNS.

---

## Índice

1. [Antes de tocar nada](#1-antes-de-tocar-nada)
2. [Cloudflare: crear la zona e importar el DNS](#2-cloudflare-crear-la-zona-e-importar-el-dns)
3. [Donweb: cambiar los nameservers](#3-donweb-cambiar-los-nameservers)
4. [Vercel: conectar el dominio y el certificado](#4-vercel-conectar-el-dominio-y-el-certificado)
5. [Resend: verificar el dominio y probar el formulario](#5-resend-verificar-el-dominio-y-probar-el-formulario)
6. [Turnstile: proteger los formularios](#6-turnstile-proteger-los-formularios)
7. [GA4](#7-ga4)
8. [Google Search Console](#8-google-search-console)
9. [Bing Webmaster Tools](#9-bing-webmaster-tools)
10. [Directorios B2B](#10-directorios-b2b)
11. [Cierre del dominio viejo](#11-cierre-del-dominio-viejo)
12. [Performance: medir con brotli](#12-performance-medir-con-brotli)
13. [Checklist final](#13-checklist-final)

Apéndices:

- [Apéndice A: 301 opcional](#apéndice-a-301-opcional)
- [Apéndice B: ¿activar CDN/WAF de Cloudflare?](#apéndice-b-activar-cdnwaf-de-cloudflare)

---

## 1. Antes de tocar nada

Si el dominio ya tuvo DNS en Donweb (mail, verificaciones, Resend), **esos
registros se pierden si cambiás los nameservers sin copiarlos**. Cloudflare
importa la zona automáticamente, pero conviene tener el respaldo a mano.

- [ ] En Donweb, entrar a la administración DNS del dominio y **sacar captura o
      exportar** todos los registros actuales.
- [ ] Anotar cuáles están en uso:
      - TXT de Resend (`resend._domainkey`, SPF de `send`)
      - MX de `send`
      - Cualquier TXT de verificación (Google, Meta, etc.)
      - CNAME o A del sitio actual, si hubiera
- [ ] Confirmar que tenés acceso al panel de Vercel del proyecto.
- [ ] Confirmar que tenés acceso a la cuenta de Resend.
- [ ] Si el dominio tiene **DNSSEC** activo en Donweb, desactivalo antes de
      cambiar los nameservers. Con DNSSEC activo y nameservers nuevos, el dominio
      deja de resolver hasta que se quite el registro DS.
- [ ] Correr el chequeo de SEO en local antes de publicar:

```bash
npm run seo:ci
```

Ese comando hace build de producción, levanta el sitio y valida links internos,
cadenas de redirect y canonicals. Tiene que terminar sin errores.

> **Regla de oro:** primero se replica la zona en Cloudflare, después se cambian
> los nameservers. Nunca al revés.

---

## 2. Cloudflare: crear la zona e importar el DNS

1. Entrá a https://dash.cloudflare.com y creá una cuenta (plan **Free**).
2. **Add a site** → escribí `uxnicorp.com` → plan Free.
3. Cloudflare escanea el DNS actual y propone una lista de registros importados.
   **Revisala a mano** contra la captura del paso 1: si falta un TXT de Resend o
   una verificación, agregalo ahora.
4. Confirmá. Cloudflare te muestra **dos nameservers** únicos de tu cuenta, con
   esta forma:

   ```
   ada.ns.cloudflare.com
   bob.ns.cloudflare.com
   ```

   Anotalos: los necesitás en la sección 3 (Donweb). No los inventes.

5. Dejá la zona creada aunque todavía diga *Pending*. Se activa cuando Donweb
   propague el cambio.

### Registros que tiene que tener la zona

Cargalos en **DNS → Records**. La columna *Proxy* va siempre en **DNS only**
(nube gris) mientras se valida el dominio en Vercel.

| Tipo | Nombre | Contenido | Proxy |
|---|---|---|---|
| `A` | `@` | `76.76.21.21` | DNS only |
| `CNAME` | `www` | `cname.vercel-dns.com` | DNS only |
| `TXT` | `resend._domainkey` | *(el valor que muestra Resend)* | — |
| `MX` | `send` | *(el host que muestra Resend, prioridad 10)* | — |
| `TXT` | `send` | `v=spf1 include:amazonses.com ~all` | — |
| `TXT` | `_dmarc` | `v=DMARC1; p=none; rua=mailto:uxnicorp@gmail.com` | — |
| `TXT` | `@` | `google-site-verification=...` | — |

Notas:

- Si Vercel te muestra otro valor de IP o CNAME en su panel, **usá el que muestra
  Vercel**, no el de esta tabla. El panel es la fuente de verdad y la verificación
  del dominio compara el registro exacto. Los proyectos nuevos suelen recibir
  `216.198.79.1` en lugar de `76.76.21.21`.
- Si al agregar el dominio en Vercel (sección 4) aparece un TXT llamado `_vercel`,
  cargalo tal cual. Es la verificación de propiedad cuando el DNS no lo maneja
  Vercel.
- Si el dominio tenía registros **`CAA`**, tienen que permitir a Vercel emitir el
  certificado: agregá `letsencrypt.org` y `pki.goog`, o directamente borralos. Con
  un CAA restrictivo el SSL queda en error y no hay forma de adivinarlo.
- El registro `A` de `@` y el `CNAME` de `www` los podés cargar ahora o después
  del paso 4. No rompen nada mientras el dominio no apunte a Vercel.
- Si la importación trajo un `A` de parking o del hosting viejo, **borralo**: si
  queda, el apex sigue apuntando a Donweb y Vercel nunca valida el dominio.
- Si hay un `MX` en `@` de una casilla de Donweb que ya no usás, borralo. Los
  únicos registros de correo necesarios son los de `send` (Resend).
- El TXT de Google se carga en la sección 8 (Search Console).
- Los registros de mail (MX y TXT) **nunca** llevan proxy: Cloudflare no proxea
  correo.

---

## 3. Donweb: cambiar los nameservers

1. Entrá a Donweb → **Mis dominios** → `uxnicorp.com` → la opción de
   **servidores de nombres / DNS**.
2. Reemplazá los nameservers actuales por los dos que te dio Cloudflare.
3. Guardá. Donweb puede tardar unos minutos en aceptarlo y a veces manda un mail
   de confirmación: si no aparece el cambio en el panel, revisá la casilla.
4. Verificá la propagación desde PowerShell:

   ```powershell
   Resolve-DnsName uxnicorp.com -Type NS
   ```

   Cuando devuelva los `*.ns.cloudflare.com`, la zona está delegada. Puede tardar
   de minutos a 24-48 h; lo normal es menos de 1 h.

5. En Cloudflare, el estado de la zona tiene que pasar de *Pending* a **Active**.

> Mientras propaga, el sitio puede quedar intermitente. Es normal y no requiere
> hacer nada.

---

## 4. Vercel: conectar el dominio y el certificado

1. En Vercel → Project → **Settings → Domains** → **Add**.
2. Agregá `uxnicorp.com` y marcalo como **Primary**.
3. Agregá `www.uxnicorp.com` y configuralo para que **redirija al apex**
   (Vercel lo ofrece como opción del dominio).
4. Revisá que las variables de entorno estén cargadas en **Production**:

```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
RESEND_API_KEY=re_xxxxxxxx
CONTACT_TO=uxnicorp@gmail.com
CONTACT_FROM=UXnicorp <contacto@uxnicorp.com>
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAA...
TURNSTILE_SECRET_KEY=0x4AAAAAAA...
```

Las dos de Turnstile se explican en la sección 6; si todavía no las tenés,
dejalas vacías por ahora.

5. Hacé un **redeploy** para que tome los cambios.

### El certificado

**No compres ningún certificado.** Con el dominio apuntando a Vercel, el SSL se
emite solo (Let's Encrypt) y se renueva automático.

- [ ] En **Settings → Domains**, el dominio tiene que mostrar
      **Valid Configuration** y el candado.
- [ ] No hace falta tocar nada en Cloudflare: con la nube gris, Cloudflare solo
      resuelve DNS y el TLS lo termina Vercel.

### Verificar

```powershell
curl.exe -I https://uxnicorp.com
curl.exe -I http://uxnicorp.com
```

Esperado: `200` en HTTPS, y en HTTP un `308` que redirige a HTTPS. En el
navegador, el candado tiene que aparecer sin advertencias.

> Si Vercel dice **Invalid Configuration**, casi siempre es una de estas tres:
> el `A` de `@` no coincide con el que muestra el panel, falta el TXT `_vercel`,
> o hay un `CAA` que no permite emitir el certificado.

> Si más adelante activás el proxy naranja de Cloudflare, el modo SSL tiene que
> ser **Full (strict)**. Nunca *Flexible*: genera loop de redirecciones.

---

## 5. Resend: verificar el dominio y probar el formulario

> **Estado actual (pre-migración):** `uxnicorp.com.ar` es el único dominio
> verificado en Resend (`CONTACT_FROM=UXnicorp <contacto@uxnicorp.com.ar>`).
> Se deja vencer: en cuanto `uxnicorp.com` esté verificado, cambiá el remitente a
> `UXnicorp <contacto@uxnicorp.com>` y no vuelvas al `.com.ar`.

Cuando la migración esté hecha, el remitente por defecto será
`contacto@uxnicorp.com`, así que el dominio tiene que estar verificado en Resend
o los mails no salen.

1. Entrá a https://resend.com → **Domains** → `uxnicorp.com`.
2. Si dice **Verified**, listo. Si dice *Pending* o *Failed*, copiá los registros
   que muestra y comparalos con los de Cloudflare (paso 2). Los más comunes:

| Tipo | Nombre | Para qué |
|---|---|---|
| `TXT` | `resend._domainkey` | DKIM |
| `MX` | `send` | rebotes |
| `TXT` | `send` | SPF |

3. Guardá y esperá la re-verificación (minutos).
4. Probá el formulario en producción. **Si todavía no activaste Turnstile**
   (sección 6), podés usar este curl; con Turnstile activo va a devolver
   `400 turnstile_required`, que es lo esperado:

```powershell
curl.exe -X POST https://uxnicorp.com/api/contacto `
  -H "Content-Type: application/json" `
  -d '{"nombre":"Prueba","email":"alguien@ejemplo.com","tipo":"Landing Page","mensaje":"test","modo":"email","locale":"es"}'
```

- [ ] Llega el mail a `uxnicorp@gmail.com`.
- [ ] Llega el mail de confirmación (gracias + servicios) a `alguien@ejemplo.com`.
- [ ] En Resend → **Logs** aparecen los envíos como *Delivered*.
- [ ] Repetir con `/api/ux-score` si querés validar el resumen al visitante:

```powershell
curl.exe -X POST https://uxnicorp.com/api/ux-score `
  -H "Content-Type: application/json" `
  -d '{"email":"alguien@ejemplo.com","score":72,"status":"Bueno","locale":"es"}'
```

> Hay rate limit: 5 envíos por IP cada 10 minutos en `/api/contacto` y 2 mails
> por dirección cada 10 minutos en `/api/ux-score`. Si repetís la prueba muchas
> veces vas a recibir `429 rate_limited`, no un error de configuración.

> Los leads siguen llegando a Gmail. No hace falta crear una casilla
> `@uxnicorp.com`: Resend solo envía.

---

## 6. Turnstile: proteger los formularios

Los dos endpoints que mandan mail (`/api/contacto` y `/api/ux-score`) ya tienen
validación, rate limit y honeypot. Turnstile agrega una prueba anti-bot en el
navegador que el servidor valida antes de enviar cualquier mail. Es **gratis**,
no pide tarjeta y no requiere tocar el DNS ni el proxy de Cloudflare.

### 6.1 Crear el widget

1. Entrá a https://dash.cloudflare.com → menú lateral **Turnstile** →
   **Add widget**.
2. Nombre: `uxnicorp.com`.
3. **Hostnames:** agregá `uxnicorp.com` y `www.uxnicorp.com`.
   Turnstile **no acepta comodines** (`*.vercel.app`): para los previews de Vercel
   usá las claves de prueba en el entorno *Preview* (ver 6.2).
4. **Widget Mode:** `Managed` (recomendado).
5. Guardá. Cloudflare te muestra dos claves:
   - **Site Key** (pública) → va en `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
   - **Secret Key** (privada) → va en `TURNSTILE_SECRET_KEY`

### 6.2 Cargar las variables

En Vercel → **Settings → Environment Variables** (Production; repetí en Preview
si querés que los previews también validen):

```
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAA...
TURNSTILE_SECRET_KEY=0x4AAAAAAA...
```

Para **Preview**, cargá las claves de prueba (`1x000...`) en ese entorno. Así los
previews funcionan sin tener que autorizar cada URL efímera, que cambia en cada
deploy y no se puede comodinar.

En local, en `.env.local`:

```
NEXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA
TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA
```

> Las claves que empiezan con `1x000...` son las de prueba oficiales de
> Cloudflare: siempre pasan. Sirven para desarrollo; **nunca** en producción.

Después hacé un **redeploy**. La site key se incrusta en el build: si la cargás
sin redeploy, el widget no aparece.

### 6.3 Cómo queda el flujo

- El widget se muestra en el formulario de contacto y en “Recibí el resumen por
  email” del UX Score, solo si `NEXT_PUBLIC_TURNSTILE_SITE_KEY` está definida.
- El navegador manda `turnstileToken` dentro del JSON.
- El servidor lo valida contra Cloudflare **antes de enviar cualquier mail**:
  - sin token → `400 turnstile_required`
  - token inválido o vencido → `400 turnstile_failed`
  - Cloudflare caído o timeout → `503 turnstile_unavailable`
- Los tokens son de un solo uso: después de cada envío el widget se resetea y
  pide uno nuevo.
- Si `TURNSTILE_SECRET_KEY` **no** está definida, el servidor omite la
  verificación: los formularios siguen funcionando, pero **quedan sin
  protección**. En producción tienen que estar las dos claves.

> **Ojo con configurar una sola.** Si cargás `TURNSTILE_SECRET_KEY` pero te
> olvidás de `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, el widget no se muestra, el
> navegador no manda token y **todos los envíos fallan con 400** (el formulario
> de contacto igual abre WhatsApp/mailto, así que el error pasa desapercibido).
> Cargá las dos juntas y hacé el redeploy una sola vez.

### 6.4 Verificar

1. Abrí `https://uxnicorp.com/#contacto` en incógnito: tiene que aparecer el
   widget de Cloudflare (a veces tarda un segundo).
2. Enviá el formulario: llega el mail y en Resend → **Logs** aparece
   *Delivered*.
3. Confirmá que el servidor rechaza un POST sin token:

```powershell
curl.exe -X POST https://uxnicorp.com/api/contacto `
  -H "Content-Type: application/json" `
  -d '{"nombre":"Prueba","email":"alguien@ejemplo.com","tipo":"Landing Page","mensaje":"test"}'
```

Esperado: `400` con `{"ok":false,"error":"turnstile_required"}`. Si devuelve
`200`, falta `TURNSTILE_SECRET_KEY` o no hiciste redeploy.

> Si repetís este curl más de 5 veces en 10 minutos vas a ver `429 rate_limited`.
> No es un problema de Turnstile: esperá unos minutos y volvé a probar.

> La CSP ya permite `challenges.cloudflare.com` en `script-src`, `frame-src` y
> `connect-src`. No hay que cambiar nada en Cloudflare para eso.

---

## 7. GA4

La propiedad ya existe y el sitio ya está instrumentado. Solo hay que confirmar
que el flujo apunta al dominio nuevo.

1. https://analytics.google.com → **Administrar → Flujos de datos**.
2. Abrí el flujo web y revisá que la URL sea `https://uxnicorp.com`.
   Si quedó la vieja, editala.
3. Confirmá que `NEXT_PUBLIC_GA_ID` está en Vercel y redeployá.
4. **Informes → Tiempo real**: abrí el sitio en incógnito, aceptá el banner de
   cookies y mirá si aparecés.
5. En **Administrar → Eventos**, marcá como evento clave `generate_lead` si no lo
   está.

Detalle completo en `docs/ga4-setup.md`.

---

## 8. Google Search Console

1. Entrá a https://search.google.com/search-console → **Agregar propiedad**.
2. Elegí **Dominio** (no "Prefijo de URL") y escribí `uxnicorp.com`.
   La propiedad de dominio cubre `www`, `http` y `https` de una sola vez.
3. Google te da un TXT `google-site-verification=...`.
4. Cargalo en Cloudflare como `TXT` en `@` (DNS only).
5. Volvé a GSC y hacé **Verificar**.
6. **Sitemaps** → enviá `https://uxnicorp.com/sitemap.xml`.

Después, **Inspección de URL** sobre las páginas que importan, una por una, y
pedí indexación:

- [ ] `/`
- [ ] `/servicios`
- [ ] `/servicios/sistemas-gestion`
- [ ] `/casos`
- [ ] `/blog`
- [ ] `/blog/software-erp-a-medida-cuanto-cuesta-argentina`
- [ ] `/en`
- [ ] `/en/servicios`
- [ ] `/en/casos`

Pasadas 48 h, mirá **Páginas → Indexación** para detectar errores.

> **No usar "Change of Address"**. Esa herramienta sirve para mudanzas con 301 y
> acá el `.com.ar` se deja vencer. Tampoco hace falta crear una propiedad nueva
> para el dominio viejo: si ya existe, se deja como está (sección 11).

---

## 9. Bing Webmaster Tools

1. https://www.bing.com/webmasters → **Import from Google Search Console**.
   Es la vía más rápida: hereda verificación y sitemaps.
2. Si preferís manual: agregá `https://uxnicorp.com`, verificá con el mismo TXT
   (o con el que te dé Bing) y enviá el sitemap.
3. Opcional: **IndexNow**. Acelera la indexación de páginas nuevas. Requiere una
   clave y un endpoint; se puede sumar más adelante sin tocar el resto.

Bing alimenta también a DuckDuckGo y a algunos asistentes con búsqueda web, así
que no es tráfico menor.

---

## 10. Directorios B2B

**Regla:** primero **todos los perfiles gratuitos**, después reseñas reales, y
recién ahí evaluar pagar. Pagar por un perfil sin reseñas ni casos no sirve: los
directorios rankean por actividad y reviews, no por el plan.

### Antes de empezar: kit de assets

Tener esto listo evita rehacer perfiles:

- [ ] Logo cuadrado 512×512 y versión horizontal en PNG/SVG.
- [ ] Descripción corta (150 caracteres) y larga (750 caracteres), en ES y EN.
- [ ] Lista de servicios con nombres consistentes con el sitio.
- [ ] 3 a 6 imágenes de casos reales (capturas o mockups).
- [ ] URL canónica: `https://uxnicorp.com`.
- [ ] Email de contacto y teléfono/WhatsApp **idénticos en todos lados** (NAP).

### Prioridad 1 — presencia base (gratis)

| Plataforma | Tipo | Para qué |
|---|---|---|
| Google Business Profile | Ficha local/empresa | Aparecer en Maps y en el panel de marca |
| Bing Places | Ficha local | Equivalente en Bing |
| Apple Business Connect | Ficha local | Maps en iPhone/Mac |
| LinkedIn (página de empresa) | Red profesional | B2B, credibilidad, empleo |
| Crunchbase | Base de empresas tech | Perfil de empresa, funding, stack |
| GitHub (organización) | Código | Prueba técnica, links desde repos |

> **Google Business Profile:** si no querés publicar la dirección de tu casa,
> configurala como *service area business* (área de servicio, sin dirección
> visible). Sirve igual para aparecer en el panel de marca y en Maps de la zona.
> La dirección y el teléfono tienen que ser los mismos en todas las plataformas.

### Prioridad 2 — directorios de agencias y desarrollo (gratis con upsell)

| Plataforma | Plan gratuito | Ojo con |
|---|---|---|
| Clutch | Perfil free | Pide reviews verificadas para rankear; el plan pago es por leads |
| GoodFirms | Perfil free | Similar a Clutch, compite por la misma búsqueda |
| DesignRush | Listado free | Bueno para diseño/UX; pago para destacar |
| Sortlist | Perfil free | Muy usado en Europa; leads pagos |
| The Manifest | Perfil free | Del mismo grupo que Clutch, se completa casi solo |
| TechBehemoths | Perfil free | Directorio tech con foco en Europa del Este/LatAm |

### Prioridad 3 — reputación y portfolio

| Plataforma | Plan gratuito | Para qué |
|---|---|---|
| Trustpilot | Plan free | Reseñas de clientes; el pago es para herramientas, no para publicar |
| Behance | Free | Portfolio visual de UI/UX |
| Dribbble | Free | Piezas sueltas; Pro es opcional |

### Cómo hacerlo bien

- [ ] Cargar primero los 6 de Prioridad 1 en una sola sesión: son los que más
      pesan para una empresa chica.
- [ ] Un perfil por plataforma. Los duplicados penalizan.
- [ ] Misma descripción y mismos servicios en todos (coherencia de marca).
- [ ] Pedir **reseñas reales** a clientes que ya trabajaron con ustedes, con
      nombre y empresa. Nunca compradas.
- [ ] Linkear siempre al dominio canónico, no a redes sociales.
- [ ] Revisar los perfiles cada 3 meses: los directorios penalizan la inactividad.

---

## 11. Cierre del dominio viejo

El `.com.ar` se deja vencer. Consecuencias, para que no sorprendan:

| Qué pasa | Impacto |
|---|---|
| Los backlinks al `.com.ar` mueren | Se pierde la autoridad acumulada |
| El tráfico que venía del viejo dominio da error | Se pierde ese remanente |
| No se puede usar "Change of Address" | Google no transfiere señales entre dominios |
| El nuevo dominio arranca de cero | La indexación tarda semanas, no días |

### Qué hacer antes del vencimiento

- [ ] Actualizar el link en todos los perfiles que ya cargaste (sección 10).
- [ ] Actualizar firmas de mail, bios de redes y WhatsApp Business.
- [ ] Si hay clientes o proveedores que linkean al `.com.ar`, pedirles el cambio.
- [ ] Dejar la propiedad vieja que ya existe en GSC por 6 meses para ver qué URLs
      siguen recibiendo hits y detectar links que faltó actualizar. Cuando el
      dominio venza y deje de tener datos, se puede borrar.
- [ ] Si algún día hace falta un 301, exportar las URLs viejas desde GSC
      (Cobertura → páginas excluidas) o desde los logs del hosting.

> Si en algún momento cambian de opinión, el procedimiento está en el Apéndice A.

---

## 12. Performance: medir con brotli

El sitio se despliega en Vercel, y Vercel comprime las respuestas con
**brotli**. `next start` local, en cambio, solo comprime con **gzip**. La
diferencia no es cosmética: el documento del home pasa de **65 KB (gzip) a
35 KB (brotli)**. Como el documento es la primera petición del grafo de LCP,
medir con gzip inventa ~1,4 s de LCP que ningún visitante real paga.

Por eso la medición levanta un proxy brotli delante de `next start`:

- `npm run start:br` arranca `next start` en `PORT+1` y un proxy brotli en
  `PORT` (por defecto `http://127.0.0.1:3000`).
- `npm run perf` ya lo usa: `lhci autorun` arranca `start:br` y espera la
  línea `brotli proxy on`.

Si un cliente no manda `Accept-Encoding: br`, el proxy deja que `next start`
responda con gzip como siempre. Vercel ignora el script: en producción la
compresión la hace el edge.

### Resultado medido (Lighthouse 12, Lantern, mobile slow 4G + CPU 4x)

| URL | Perf | LCP | TBT | CLS |
| --- | --- | --- | --- | --- |
| `/` | 100 | 1,6 s | 50–60 ms | 0 |
| `/en` | 99–100 | 1,3–1,6 s | 60–110 ms | 0 |
| `/servicios` | 100 | 1,3–1,6 s | 20–30 ms | 0 |
| `/blog/software-erp-a-medida-cuanto-cuesta-argentina` | 98–100 | 1,4–2,4 s | 40–50 ms | 0 |

Desktop (`--preset=desktop`): **100** en las cuatro, LCP 0,5–0,8 s, TBT 0,
CLS 0 y 441 KB de peso total en el home.

### Cómo volver a medirlo

```bash
npm run build
npm run start:br            # queda escuchando en :3000
# en otra terminal:
npx lighthouse http://127.0.0.1:3000/ --preset=desktop --view
npx lighthouse http://127.0.0.1:3000/ --view
```

O todo junto con `npm run perf` (build + LHCI con los umbrales de
`lighthouserc.cjs`).

### Si algún día se sirve sin brotli

Con gzip el mismo home mide **95 de performance y LCP 2,8 s**; el resto de las
métricas no cambia. No es un problema del sitio: es que el documento pesa casi
el doble. Si se migra el hosting a algo que no negocie brotli, conviene poner
Cloudflare con proxy naranja delante (ver Apéndice B), que sí lo hace.

---

## 13. Checklist final

**Infraestructura**

- [ ] Cloudflare: zona **Active** con los registros correctos.
- [ ] Vercel: `uxnicorp.com` primario, `www` redirigiendo, SSL válido.
- [ ] `http://` redirige a `https://` con 308.
- [ ] `https://www.uxnicorp.com` redirige a `https://uxnicorp.com` con 308.
- [ ] Turnstile: widget creado para `uxnicorp.com` y `www.uxnicorp.com`.
- [ ] `NEXT_PUBLIC_TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY` cargadas en Vercel + redeploy.
- [ ] Un POST sin token devuelve `400 turnstile_required`.
- [ ] El widget aparece y un envío real pasa la verificación.
- [ ] Formulario de contacto llega a Gmail.
- [ ] Formulario de UX Score responde y envía.

**Analítica y buscadores**

- [ ] GA4 en tiempo real registra visitas.
- [ ] GSC: propiedad de dominio verificada, sitemap enviado.
- [ ] Bing: importado desde GSC.
- [ ] Sin errores de rastreo en GSC a las 48 h.

**Presencia**

- [ ] 6 perfiles de Prioridad 1 completos.
- [ ] Al menos 3 reseñas reales pedidas.
- [ ] Perfiles de Prioridad 2 cargados (aunque sea sin reviews al inicio).

**Legal**

- [ ] La política de privacidad ya menciona Google Analytics, Resend y Cloudflare
      Turnstile (IP y señales del navegador), en ES y EN. Confirmar que la versión
      publicada es la última antes de anunciar el dominio.

**SEO técnico**

- [ ] `npm run seo:ci` pasa en local.
- [ ] El workflow de CI (`.github/workflows/seo-guard.yml`) está verde. El
      workflow tiene que estar **commiteado** para correr en GitHub; mientras
      tanto, el chequeo local es la única red.
- [ ] `https://uxnicorp.com/sitemap.xml` responde 200.
- [ ] `https://uxnicorp.com/robots.txt` apunta al sitemap correcto.
- [ ] `https://uxnicorp.com/llms.txt` responde 200.
- [ ] Pegar `https://uxnicorp.com` en WhatsApp o LinkedIn muestra la preview con
      imagen (valida OG image y metadatos en la práctica).

**Performance**

- [ ] `npm run perf` verde: mobile ≥ 95 y LCP ≤ 2,5 s en las 4 URLs.
- [ ] `npm run start:br` responde `Content-Encoding: br` en el documento.
- [ ] Vercel sirve brotli en producción:
      `curl -I -H "Accept-Encoding: br" https://uxnicorp.com/` debe devolver
      `content-encoding: br`.

---

## Apéndice A: 301 opcional

Si en algún momento deciden mantener el `.com.ar` y redirigir, hay dos caminos en
Cloudflare (ambos disponibles en plan Free):

> Los redirects de Cloudflare **solo funcionan con el proxy activo** (nube
> naranja). En la zona del `.com.ar` alcanza con un `A` proxeado a cualquier IP
> de relleno (por ejemplo `192.0.2.1`): el redirect se resuelve en el edge y
> nunca llega al origen.

**Opción rápida: Bulk Redirects**

1. Mantener el dominio `.com.ar` activo y agregarlo como **zona aparte** en la
   misma cuenta de Cloudflare (con sus propios nameservers delegados desde
   Donweb). Es un dominio distinto: no comparte la zona de `uxnicorp.com`.
2. **Rules → Redirect Rules → Bulk Redirects**: crear una lista con
   `uxnicorp.com.ar` y `www.uxnicorp.com.ar` apuntando a `https://uxnicorp.com`,
   tipo **301**, con *preserve path* y *preserve query string* activados.
3. Probar con `curl.exe -I https://uxnicorp.com.ar/servicios` y confirmar el 301
   al path equivalente.
4. Recién entonces, en GSC, usar **Change of Address** desde la propiedad vieja.

**Opción con más control: Single Redirect**

Expresión de entrada:

```
(http.host eq "uxnicorp.com.ar") or (http.host eq "www.uxnicorp.com.ar")
```

URL de destino (preserva cualquier path):

```
concat("https://uxnicorp.com", http.request.uri.path)
```

Tipo **301**, con *Preserve query string* activado.

---

## Apéndice B: ¿activar CDN/WAF de Cloudflare?

**Hoy no hace falta.** Vercel ya sirve el sitio desde su CDN global y mitiga
DDoS; y el formulario ya tiene rate limit propio (5 envíos por IP cada 10 min).

| Función | Para qué sirve | ¿La necesitás? |
|---|---|---|
| CDN | Acercar archivos estáticos al visitante | No, Vercel ya lo hace |
| WAF | Bloquear requests maliciosos | Solo si aparece spam o scraping |
| DDoS | Absorber ataques de tráfico | Vercel ya cubre lo básico |
| Bot Fight Mode | Frenar bots simples | Opcional |
| Rate limiting | Limitar requests por IP | Free incluye 1 regla, pero con ventana fija de 10 s: sirve para picos, no para “5 por hora”. Para ventanas largas hace falta Pro |

Activalo si pasa alguna de estas:

- Llega spam al mail a pesar del rate limit del formulario.
- Analytics muestra picos de tráfico raro.
- Detectás que copian el sitio entero.
- La factura de Vercel sube por tráfico anómalo.

**Cómo activarlo sin romper nada:**

1. En Cloudflare, poner el `A` y el `CNAME` en **Proxied** (nube naranja).
2. **SSL/TLS → Overview**: modo **Full (strict)**.
3. **SSL/TLS → Edge Certificates**: activar *Always Use HTTPS*.
4. Probar el sitio en incógnito: candado, sin loops, formulario funcionando.
5. Si algo falla, volver a **DNS only** y el sitio queda como estaba.

> Errores típicos: modo *Flexible* (loop infinito de redirects) y activar el proxy
> antes de que Vercel emita el certificado (falla la validación del dominio).
