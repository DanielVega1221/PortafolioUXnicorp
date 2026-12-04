# Subida y configuración — uxnicorp.com

Checklist paso a paso para publicar el sitio en Vercel con el dominio definitivo `https://uxnicorp.com`.

> Estado del código: listo para subir. El dominio `.com` ya está configurado en canonical/OG/sitemap/robots/JSON-LD/mails. Antes de publicar se verificó: `tsc`, `lint`, `build` y `seo:ci` OK (123 páginas, sin links rotos ni redirects).

---

## 0. Antes de tocar Vercel

- [ ] **Commitear y pushear** los cambios a `main` (o a la rama que Vercel despliega). Ahora mismo hay cambios sin commit.
- [ ] Confirmar que el deploy va al proyecto correcto de Vercel.
- [ ] No publicar este build en un dominio indexable hasta que `uxnicorp.com` resuelva. El preview `*.vercel.app` es seguro porque queda `noindex` automáticamente.

---

## 1. DNS y dominio (hacer primero)

El código ya apunta a `https://uxnicorp.com`. Si se publica antes de que el dominio resuelva, los canonical/OG/sitemap van a apuntar a un dominio inexistente.

- [ ] Delegar/apuntar el DNS de `uxnicorp.com` según la guía: `docs/migracion-dominio-y-seo.md`.
- [ ] En Vercel → Project → **Settings → Domains**:
  - [ ] Agregar `uxnicorp.com` como **Primary**.
  - [ ] Agregar `www.uxnicorp.com` y configurarlo para que **redirija al apex** (`uxnicorp.com`).
- [ ] Esperar propagación DNS.
- [ ] Verificar:

```powershell
Resolve-DnsName uxnicorp.com -Type A
curl.exe -I https://uxnicorp.com
curl.exe -I http://uxnicorp.com
```

Esperado: `200` en HTTPS y `308` de HTTP a HTTPS. Candado SSL válido (Vercel lo emite automáticamente; no comprar certificado).

> `uxnicorp.com.ar` se deja vencer, sin 301.

---

## 2. Resend (mails)

El formulario de contacto y el UX Score envían mails con Resend.

- [ ] Entrar a https://resend.com → **Domains** → **Add Domain** → `uxnicorp.com`.
- [ ] Agregar los registros DNS que pida Resend (en Cloudflare/DNS):
  - [ ] DKIM (`resend._domainkey`) — TXT.
  - [ ] SPF (`send`) — TXT/MX según indique Resend.
- [ ] Esperar a que el dominio quede **Verified**.
- [ ] Confirmar el remitente: el código usa por defecto `UXnicorp <contacto@uxnicorp.com>`.

### Importante

- **No usar `@uxnicorp.com` antes de verificarlo.** Si se envía sin verificar, Resend responde `403: The domain is not verified`.
- Si necesitás que los mails funcionen antes de verificar `.com` (y mientras `uxnicorp.com.ar` siga verificado/vivo), cargá temporalmente en Vercel:

```env
CONTACT_FROM=UXnicorp <contacto@uxnicorp.com.ar>
```

- [ ] Apenas `.com` quede verificado, borrar esa variable (o cambiarla a `UXnicorp <contacto@uxnicorp.com>`) y redeployar.

Referencia detallada: `docs/contacto-email.md`.

---

## 3. Turnstile (anti-spam)

Protege `/api/contacto` y `/api/ux-score`.

- [ ] Crear un widget en https://dash.cloudflare.com → **Turnstile** → **Add widget**.
- [ ] Tipo: **Managed**.
- [ ] Hostnames:
  - [ ] `uxnicorp.com`
  - [ ] `www.uxnicorp.com`
- [ ] Copiar la **Site Key** (pública) y la **Secret Key** (privada).

### Regla importante

- Cargar **las dos** keys juntas.
- Si cargás solo `TURNSTILE_SECRET_KEY` sin `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, el widget no se muestra y el servidor rechaza los envíos con `turnstile_required`.
- Si cargás solo la site key sin la secret, la verificación server-side queda deshabilitada.

---

## 4. Variables de entorno en Vercel

Cargarlas en **Project → Settings → Environment Variables → Production** (y Preview si querés probar ahí).

| Variable | Valor / ejemplo | Cuándo se lee | Obligatoria |
|---|---|---|---|
| `NEXT_PUBLIC_GA_ID` | `G-XXXXXXXXXX` | **Build** | No (vacía = sin GA) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | `0x4AAAAAAA...` | **Build** | Sí, junto con la secret |
| `RESEND_API_KEY` | `re_xxxxxxxx` | Runtime | Sí para mails |
| `CONTACT_TO` | `uxnicorp@gmail.com` | Runtime | No (ese es el default) |
| `CONTACT_FROM` | `UXnicorp <contacto@uxnicorp.com>` | Runtime | No (ese es el default; solo setear si hay que usar fallback temporal) |
| `TURNSTILE_SECRET_KEY` | `0x4AAAAAAA...` | Runtime | Sí, junto con la site key |

### Notas

- `NEXT_PUBLIC_GA_ID` y `NEXT_PUBLIC_TURNSTILE_SITE_KEY` se hornean en el **build**. Si las cambiás después, hay que hacer **redeploy**.
- `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` y `TURNSTILE_SECRET_KEY` se leen en **runtime**.
- No pegar la API key en archivos del repo. Ya existe en `.env.local` local (ignorado por git).
- `.env.local` local hoy tiene `CONTACT_FROM` apuntando a `.com.ar`; cambiarlo a `.com` cuando el dominio esté verificado en Resend.

---

## 5. Deploy

- [ ] Confirmar que las variables `NEXT_PUBLIC_*` ya estén cargadas **antes** del build.
- [ ] Hacer deploy (push a la rama conectada, o deploy manual desde Vercel).
- [ ] Si cambiaste variables `NEXT_PUBLIC_*` después de un build previo, hacer **Redeploy**.

---

## 6. Verificación post-deploy

### Sitio

- [ ] `https://uxnicorp.com/` carga con candado.
- [ ] `http://uxnicorp.com` redirige a HTTPS.
- [ ] `https://www.uxnicorp.com` redirige a `https://uxnicorp.com`.
- [ ] Revisar `/`, `/en`, `/#contacto`, `/ux-score`, `/en/ux-score`.
- [ ] Abrir consola del navegador: sin errores.

### SEO / metadatos

- [ ] Ver código fuente de la home: canonical apunta a `https://uxnicorp.com/`.
- [ ] `https://uxnicorp.com/sitemap.xml` responde 200 y las URLs son `.com`.
- [ ] `https://uxnicorp.com/robots.txt` responde 200 y referencia el sitemap `.com`.
- [ ] `https://uxnicorp.com/llms.txt` responde 200.
- [ ] Compartir `https://uxnicorp.com` por WhatsApp/LinkedIn y revisar preview (OG).

### Contacto (email)

- [ ] En `/#contacto`, modo **Email**: completar y enviar.
- [ ] Llega el aviso interno a `CONTACT_TO`.
- [ ] Llega la confirmación al mail del visitante.
- [ ] En Resend → **Logs** aparecen como entregados.

Prueba rápida por API (solo si Turnstile todavía no está activo; con Turnstile activo debe devolver `turnstile_required`):

```powershell
curl.exe -X POST https://uxnicorp.com/api/contacto `
  -H "Content-Type: application/json" `
  -d '{"nombre":"Prueba","email":"tu-mail@ejemplo.com","tipo":"Landing Page","mensaje":"test deploy","modo":"email","locale":"es"}'
```

### Contacto (WhatsApp)

- [ ] En modo **WhatsApp**: completa el formulario y abre WhatsApp con el mensaje precargado.
- [ ] No debe enviar mails ni pegarle al endpoint.

### UX Score

- [ ] Completar `/ux-score` con un mail propio.
- [ ] Llega el aviso interno al equipo.
- [ ] Llega el informe al visitante.
- [ ] Revisar que el mail se vea bien (acentos, layout, links a `.com`).

### Privacidad / UI

- [ ] Home y `/en` no muestran `uxnicorp@gmail.com` en texto visible.
- [ ] El botón “Copiar email” / “Copy email” funciona.
- [ ] La dirección visible sigue solo en la política de privacidad.

---

## 7. Indexación y analítica

- [ ] **Google Search Console**: crear propiedad de prefijo `https://uxnicorp.com`.
- [ ] Verificar con el TXT DNS (queda en Cloudflare).
- [ ] Enviar sitemap: `https://uxnicorp.com/sitemap.xml`.
- [ ] Pedir indexación de URLs clave: `/`, `/servicios`, `/servicios/sistemas-gestion`, `/casos`, `/blog`, `/en`, `/en/servicios`.
- [ ] **Bing Webmaster Tools**: importar desde GSC o verificar y enviar sitemap.
- [ ] **GA4**: confirmar que el data stream recibe datos de `uxnicorp.com`.

---

## 8. Cierre

- [ ] Actualizar firmas de mail, bio de Instagram/LinkedIn y WhatsApp Business al dominio `.com` (el sitio y JSON-LD ya lo tienen).
- [ ] Si había clientes/proveedores linkeando al `.com.ar`, pedirles actualización.
- [ ] Mantener la propiedad vieja de GSC (si existía) unos meses para ver URLs con hits residuales.
- [ ] Borrar la variable `CONTACT_FROM` temporal si se usó el fallback `.com.ar`.

---

## Resumen rápido (orden recomendado)

1. Commit + push.
2. DNS de `uxnicorp.com` + dominio en Vercel.
3. Verificar `uxnicorp.com` en Resend.
4. Crear Turnstile para `uxnicorp.com` y `www.uxnicorp.com`.
5. Cargar variables en Vercel (las `NEXT_PUBLIC_*` antes del build).
6. Deploy / redeploy.
7. Probar contacto, UX Score, OG, sitemap y robots.
8. Search Console + Bing + GA4.
9. Actualizar perfiles externos.
