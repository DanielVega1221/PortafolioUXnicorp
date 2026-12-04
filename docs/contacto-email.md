# Recibir los leads del formulario por mail (Resend)

El formulario de contacto postea a `/api/contacto` cuando el visitante elige
Email, y esa ruta manda el lead por mail usando [Resend](https://resend.com).
**No se guarda nada**: el lead se envía y se olvida.

El visitante elige cómo seguir:

- **Email**: el lead llega siempre a `CONTACT_TO` y, además, el visitante recibe
  un mail de confirmación con el agradecimiento, quiénes somos y los servicios.
  El envío es server-side: no se abre el cliente de correo del visitante.
- **WhatsApp**: el formulario **no manda nada al servidor**. Abre el chat con el
  mensaje precargado (nombre, email, proyecto, mensaje y página) y no hay mail
  interno ni confirmación. El lead existe solo si la persona envía el WhatsApp;
  si cierra el chat sin enviar, no queda registro. Ese modo tampoco pide
  Turnstile, porque no hay request que proteger.

En modo Email el formulario también manda `origen` (la ruta de la página desde la
que se envió, por ejemplo `/servicios/sistemas-gestion/clinicas`), así el mail
dice qué servicio generó el lead. En las páginas de servicio, además, el
formulario precarga el tipo de proyecto y una primera línea de mensaje según la
página.

El idioma del visitante lo define el formulario: `/en` manda `locale: "en"` y la
confirmación (y el informe del UX Score) sale en inglés. El aviso interno a
`CONTACT_TO` queda siempre en español, porque lo lee el equipo.

Una pestaña vieja abierta antes de un deploy todavía puede postear con
`modo: "whatsapp"`. La ruta lo acepta y responde `ok` sin enviar nada, para no
duplicar el lead.

## 1. Crear la cuenta y la API key

1. Entrá a https://resend.com y registrate **con `uxnicorp@gmail.com`**
   (importante: define a qué casilla vas a poder enviar mientras no verifiques un dominio).
2. **API Keys → Create API Key** (permiso *Sending access*).
3. Copiá la clave (formato `re_xxxxxxxx`).

## 2. Cargar la variable

En el panel del hosting (Production, y Preview si aplica):

```
RESEND_API_KEY=re_xxxxxxxx
```

Opcionalmente:

```
CONTACT_TO=uxnicorp@gmail.com                  # destino de los leads (default)
CONTACT_FROM=UXnicorp <contacto@uxnicorp.com>  # remitente (default)
```

En local, copiá `.env.local` y completá lo mismo. Hacé un redeploy tras cargarlas.

## 3. Remitente y dominio

El dominio definitivo es `uxnicorp.com` y el remitente final es
`UXnicorp <contacto@uxnicorp.com>`. Antes de usarlo, el dominio tiene que estar
**verificado en Resend** (DKIM y SPF). Si no lo está, la API devuelve **403**:
`This API key is not authorized to send emails from uxnicorp.com`.

`uxnicorp.com.ar` se deja vencer y **no** debe quedar como remitente en
producción. Hoy sigue siendo el único dominio verificado en Resend, así que
sirve únicamente para probar el circuito antes de terminar la migración de DNS
(ver `docs/migracion-dominio-y-seo.md`).

Pasos para activar el remitente definitivo:

1. Terminar la migración de DNS de `uxnicorp.com`.
2. Resend → **Domains → Add Domain** → `uxnicorp.com` y verificar DKIM
   (`resend._domainkey`) y SPF (`send`).
3. Cargar `CONTACT_FROM=UXnicorp <contacto@uxnicorp.com>` (o dejarlo vacío para
   usar el default) y redeployar.

## 3.b UX Score (diagnóstico al visitante)

El resultado del UX Score (`/ux-score` y `/en/ux-score`) tiene un campo de email
opcional. Al completarlo, el navegador postea a `/api/ux-score`, que:

1. te avisa a vos (a `CONTACT_TO`) con el email, el puntaje, el objetivo, el
   diagnóstico y las prioridades, y
2. le manda al visitante el informe completo en su idioma (ES/EN): titular,
   lectura, mapa de las 4 dimensiones, 3 acciones, qué medir y, como cierre, un
   bloque de marketing con los servicios (landing, tienda, software a medida y
   rediseño), cómo trabajamos en 5 pasos, por qué con nosotros y el Plan Cuidado.

El mail va como documento HTML con `<meta charset="utf-8">` para que los
clientes no adivinen la codificación y muestren caracteres raros (por ejemplo
`â€”` en lugar de `—`). Los asuntos usan separadores ASCII (`-`) por el mismo
motivo.

El cierre del mail **no** tiene botón al formulario ni a WhatsApp: el próximo
paso es responder ese mismo mail. Así el visitante no pasa por el formulario y
su dirección nunca viaja en una URL. El botón in-page "Quiero una revisión
completa" sigue precargando el resultado en el formulario de contacto vía
`sessionStorage`.

Igual que el formulario, **no se guarda nada**: se envía y se olvida.

El aviso interno tiene prioridad: si falla, la ruta hace **un reintento** (solo
para timeouts, 429 o 5xx) y, si `CONTACT_TO` está definido distinto de
`uxnicorp@gmail.com`, un **segundo intento al default**. Ambos intentos están
acotados a ~8 segundos para no demorar la respuesta. Si aun así no sale, queda un
`[ux-score][ALERT]` en el log con el lead completo y la respuesta trae
`leadCaptured: false`; el visitante igual recibe su informe y no ve un error.

## 4. Verificar

Con el server corriendo:

```bash
curl -X POST http://localhost:3000/api/contacto \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Prueba","email":"alguien@ejemplo.com","tipo":"Landing Page","mensaje":"test","modo":"email","locale":"es"}'

curl -X POST http://localhost:3000/api/ux-score \
  -H "Content-Type: application/json" \
  -d '{"email":"vos@ejemplo.com","score":45,"status":"Hay fricción","diagnosis":"No hay motivos visibles para elegirte a vos y no a otro.","reading":"Si alguien compara tu web con la de un competidor, hoy no encuentra pruebas.","goal":"Que me contacte (consulta, presupuesto, reunión)","measure":"Contá cuántas consultas reales entran por mes, no cuántas visitas.","locale":"es","areas":[{"label":"Se entiende","value":"Mejorable"},{"label":"Da confianza","value":"Problema"}],"priorities":[{"title":"Mostrá una prueba concreta arriba","recommendation":"Un caso pesa más que decir que sos confiable.","target":"Una prueba visible antes de la mitad de la página"}]}'
```

Si llega el mail a `uxnicorp@gmail.com` (y al visitante en el UX Score y en
modo Email), quedó andando. En modo Email la respuesta al visitante es un solo
mail: gracias + quiénes somos + servicios, sin copia de su mensaje. En modo
WhatsApp no se envía ningún mail: solo se abre el chat.

## Límites del plan gratis

- 3.000 mails/mes, **100/día**.
- Cada ruta limita a 5 envíos por IP cada 10 minutos para que un visitante
  (o un bot) no agote la cuota.
- Las rutas que le escriben a una dirección elegida por el visitante
  (`/api/ux-score` y `/api/contacto`) tienen además un tope de 2 envíos por
  dirección cada 10 minutos, para no usarse como bomba de spam.
