import type { SectorTexts } from "./sistemas-gestion-types";

/**
 * Contenido en español de las 13 páginas por rubro.
 * Clave canónica = slug en español.
 */
export const CONTENIDO_ES: Record<string, SectorTexts> = {
  restaurantes: {
    nombre: "Restaurantes",
    h1: "Sistema de Gestión para Restaurantes",
    intro:
      "Te mostramos un sistema típico para un restaurante con salón y cocina: comandas, pantalla de cocina, costo por plato, menú QR, caja y facturación, todo conectado en un solo flujo. Es un ejemplo de punto de partida: el tuyo se define con tu carta, tu equipo y tu operación.",
    seo: {
      title: "Sistema de Gestión para Restaurantes",
      description:
        "Software de gestión para restaurantes: comandas, pantalla de cocina, recetas y costo por plato, menú QR, facturación y reportes. Desarrollado a medida en Argentina, sin comisiones ni plantillas.",
    },
    doloresLabel: "El día a día de un restaurante sin sistema",
    dolores: [
      {
        titulo: "La comanda viaja en papel",
        texto:
          "El mozo anota, la manda a cocina y cruza los dedos. Se pierde, se retrasa y nadie sabe en qué mesa va cada pedido.",
      },
      {
        titulo: "No sabés qué plato te deja margen",
        texto:
          "El costo de cada plato vive en la cabeza del chef o en una planilla vieja. Cambia el precio de un insumo y el margen queda desactualizado sin que nadie lo note.",
      },
      {
        titulo: "El stock se descuenta a ojo",
        texto:
          "Te enterás de que faltó un insumo cuando el cliente ya pidió. Y la mercadería se vence porque nadie vio el aviso.",
      },
      {
        titulo: "La caja no cierra con lo que salió de cocina",
        texto:
          "El cierre del día cuadra a mano entre tickets, propinas y facturas. Recién a la noche sabés si ganaste.",
      },
    ],
    ejemploNombre: "De la comanda a la caja",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para un restaurante de salón: une el pedido del cliente, la cocina y el cierre del día en un solo flujo. Sirve como punto de partida para pensar el tuyo: después elegimos juntos qué módulos necesitás.",
    modulos: [
      {
        titulo: "Comandas y mesas",
        texto:
          "El mozo carga el pedido desde una tablet o el celular. Cada mesa muestra su consumo y su estado en tiempo real: nadie pregunta «¿quién pidió qué?».",
        icono: "clipboard",
      },
      {
        titulo: "Pantalla de cocina",
        texto:
          "La cocina recibe las comandas ordenadas por hora y mesa, con el tiempo transcurrido a la vista. Marca «listo» y el mozo lo ve al instante.",
        icono: "flame",
      },
      {
        titulo: "Recetas y costo por plato",
        texto:
          "Cada plato tiene su receta con insumos y cantidades. Al venderse se descuenta el stock y el margen se recalcula solo.",
        icono: "book",
      },
      {
        titulo: "Menú QR",
        texto:
          "El cliente escanea y ve la carta con precios y fotos actualizados al segundo. Cambiar el precio de un plato no requiere reimprimir nada.",
        icono: "qr",
      },
      {
        titulo: "Caja y facturación electrónica",
        texto:
          "El cierre de mesa genera el ticket y la factura conectada a tu facturador, sin cargar los datos dos veces.",
        icono: "cash",
      },
      {
        titulo: "Reportes del día",
        texto:
          "Al cierre ya tenés: platos más vendidos, margen por plato, ventas por mozo y consumo de insumos. Sin planillas.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Mozo",
        texto: "Toma la comanda, sigue el estado de sus mesas y cierra el consumo.",
      },
      {
        rol: "Cocina",
        texto: "Ve las comandas entrar en orden, marca los platos listos y controla tiempos.",
      },
      {
        rol: "Encargado / dueño",
        texto: "Actualiza carta y precios, controla caja, margen y reportes del día.",
      },
    ],
    flujoIntro: "Cómo se conecta todo en un turno",
    flujo: [
      "El mozo abre la mesa y carga la comanda",
      "La comanda aparece en la pantalla de cocina al instante",
      "Cocina marca «listo» y el mozo lo ve en su mesa",
      "El cierre genera ticket y factura electrónica",
      "El stock de insumos se descuenta solo",
      "El reporte del día queda listo sin planillas",
    ],
    adaptacionIntro:
      "Ningún restaurante opera igual. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Tenés delivery propio o por apps",
        entonces:
          "Sumamos un módulo de pedidos online: entra el pedido, imprime en cocina y descuenta stock igual que el salón.",
      },
      {
        si: "Tenés más de un salón o más de un local",
        entonces:
          "Caja y stock por sucursal, con reportes consolidados para comparar cómo rinde cada punto.",
      },
      {
        si: "La carta cambia por temporada",
        entonces:
          "Menús con vigencia programada y costos recalculados con los precios de insumos vigentes.",
      },
      {
        si: "Tenés clientes de empresa o cuenta corriente",
        entonces:
          "Fichas de clientes con consumo histórico, límite de crédito y resumen mensual.",
      },
    ],
    arranque:
      "No necesitás arrancar con todo: podés empezar con comandas, caja y facturación, y sumar recetas o delivery cuando ya esté rodando. El alcance lo definís vos.",
    analisis:
      "Miramos cómo sale la comanda hoy, qué platos vendés más y cómo cerrás la caja.",
    ctaTitulo: "¿Querés ver cómo quedaría el sistema de tu restaurante?",
    ctaTexto:
      "Contanos cómo trabajás y te armamos una propuesta con los módulos que tu operación necesita.",
    contactoMensaje:
      "Hola, tengo un restaurante y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según lo que tu restaurante necesite. La primera charla es gratuita.",
  },

  construccion: {
    nombre: "Constructoras",
    h1: "Software para Constructoras y Obras",
    intro:
      "Te mostramos un sistema típico para una constructora con varias obras en simultáneo: presupuesto por partida, compras contra presupuesto, proveedores y certificaciones conectados, con el costo real siempre a la vista. Es un ejemplo: el tuyo se define con tus obras y tu forma de trabajar.",
    seo: {
      title: "Software para Constructoras y Obras",
      description:
        "Sistema de gestión para constructoras: control de obras, presupuestos por partida, compras, proveedores y documentación. Desarrollado a medida en Argentina, sin licencias genéricas.",
    },
    doloresLabel: "El día a día de una constructora sin sistema",
    dolores: [
      {
        titulo: "El presupuesto queda viejo al mes",
        texto:
          "Se cotiza la obra en Excel y después nadie actualiza precios de insumos. Cuando te das cuenta, el margen ya se comió.",
      },
      {
        titulo: "Compras sin control por obra",
        texto:
          "El jefe de obra compra, la administración recibe la factura semanas después y nadie sabe a qué partida cargarla.",
      },
      {
        titulo: "Certificaciones a destiempo",
        texto:
          "Se certifica tarde, se factura tarde y el flujo de caja de la obra siempre va un paso atrás de lo realmente ejecutado.",
      },
      {
        titulo: "Cero visibilidad del costo real",
        texto:
          "Cada obra es una carpeta distinta. Para saber si ganaste tenés que juntar las planillas de tres personas.",
      },
    ],
    ejemploNombre: "De la partida al costo real",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para una constructora que maneja varias obras: lo presupuestado, lo comprado y lo certificado quedan conectados por obra y por partida. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Obras y partidas",
        texto:
          "Cada obra con su presupuesto desglosado por partida: mano de obra, materiales, equipos. Lo ejecutado se compara contra lo presupuestado en tiempo real.",
        icono: "building",
      },
      {
        titulo: "Órdenes de compra",
        texto:
          "Compras cargadas contra una obra y una partida. La administración aprueba, el proveedor entrega y el costo impacta donde corresponde.",
        icono: "truck",
      },
      {
        titulo: "Proveedores y facturas",
        texto:
          "Facturas por proveedor y por obra con estado: pendiente, pagada, a certificar. El detalle de quién te debe qué, siempre a mano.",
        icono: "receipt",
      },
      {
        titulo: "Certificaciones y pagos",
        texto:
          "Seguimiento de lo ejecutado, certificaciones presentadas y pagos recibidos, por obra y por período.",
        icono: "file",
      },
      {
        titulo: "Avance y desvíos",
        texto:
          "Panel por obra: porcentaje ejecutado, desvío de costo por partida y comparación contra el presupuesto original.",
        icono: "chart",
      },
      {
        titulo: "Reportes consolidados",
        texto:
          "Todas las obras en una pantalla: costo real, margen proyectado y caja de cada una.",
        icono: "layers",
      },
    ],
    roles: [
      {
        rol: "Jefe de obra",
        texto: "Carga compras y avances desde el celular, sin volver a la oficina.",
      },
      {
        rol: "Administración",
        texto: "Aprueba órdenes de compra, controla facturas y certificaciones.",
      },
      {
        rol: "Dueño / gerencia",
        texto: "Ve el costo real y el desvío de cada obra en una pantalla.",
      },
    ],
    flujoIntro: "Cómo fluye una compra en el sistema",
    flujo: [
      "Se aprueba el presupuesto por partida",
      "El jefe de obra genera la orden de compra",
      "La administración la aprueba y se la manda al proveedor",
      "La factura ingresa cargada a la obra y a la partida",
      "El desvío de costo se actualiza al instante",
      "La certificación se arma con lo ya ejecutado",
    ],
    adaptacionIntro:
      "Cada constructora administra distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Trabajás con licitaciones públicas",
        entonces:
          "Sumamos legajos de licitación, pliegos y control de presentaciones con sus plazos.",
      },
      {
        si: "Usás subcontratistas y cuadrillas",
        entonces:
          "Contratos por especialidad, rendimientos y certificación de subcontratos, igual que una partida más.",
      },
      {
        si: "Movés materiales entre obras",
        entonces:
          "Stock de materiales con transferencias entre obras y consumo cargado a cada una.",
      },
      {
        si: "Construís y vendés unidades propias (pozos)",
        entonces:
          "Sumamos ventas de unidades con escalas de pago, reservas y trámites.",
      },
    ],
    arranque:
      "Podés arrancar solo con presupuesto y compras por obra, y sumar certificaciones o consolidados cuando lo necesites. El alcance lo definís vos.",
    analisis:
      "Miramos cómo cotizás, cómo comprás contra presupuesto y cómo certificás hoy.",
    ctaTitulo: "¿Querés ver el costo real de tus obras en una pantalla?",
    ctaTexto:
      "Contanos cómo trabajan y te armamos una propuesta con los módulos que tus obras necesitan.",
    contactoMensaje:
      "Hola, tengo una constructora y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo administres tus obras. La primera charla es gratuita.",
  },

  clinicas: {
    nombre: "Clínicas",
    h1: "Sistema de Gestión para Clínicas y Consultorios",
    intro:
      "Te mostramos un sistema típico para una clínica con varios profesionales: agenda, historia clínica electrónica, obras sociales y facturación conectadas en un solo circuito, del turno al comprobante. Es un ejemplo: el tuyo se define con tus consultorios, tus convenios y tu equipo.",
    seo: {
      title: "Sistema de Gestión para Clínicas y Consultorios",
      description:
        "Software de gestión para clínicas: agenda de turnos, historias clínicas, obras sociales y facturación. Desarrollado a medida en Argentina, sin licencias caras.",
    },
    doloresLabel: "El día a día de una clínica sin sistema",
    dolores: [
      {
        titulo: "La agenda es un WhatsApp",
        texto:
          "Los turnos llegan por chat y la recepción los acomoda a mano. Dos profesionales, misma hora, mismo paciente: conflictos.",
      },
      {
        titulo: "La historia clínica en papel",
        texto:
          "Las fichas se archivan en carpetas. Para comparar una evolución hay que encontrar la carpeta… si está donde debe estar.",
      },
      {
        titulo: "Obra social a manual",
        texto:
          "Autorizaciones, nomencladores y prestaciones se cruzan a mano en planillas. Cada error es plata que se demora.",
      },
      {
        titulo: "No sabés la ocupación real",
        texto:
          "Quién atendió más, qué convenio rinde mejor, qué profesional llena la agenda: nada de eso está medido.",
      },
    ],
    ejemploNombre: "Del turno a la factura",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para una clínica: el paciente pide turno, el profesional registra la consulta en la ficha y la facturación a obra social sale sin volver a cargar nada. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Agenda por profesional",
        texto:
          "Turnos por profesional y consultorio con disponibilidad real, lista de espera y recordatorios automáticos por WhatsApp.",
        icono: "calendar",
      },
      {
        titulo: "Historia clínica electrónica",
        texto:
          "Ficha del paciente con evolución, diagnósticos e indicaciones. Búsqueda por nombre o DNI y acceso por roles.",
        icono: "clipboard",
      },
      {
        titulo: "Obras sociales y autorizaciones",
        texto:
          "Prestaciones por obra social, autorizaciones con vencimiento y control de lo facturado contra lo autorizado.",
        icono: "shield",
      },
      {
        titulo: "Facturación integrada",
        texto:
          "La consulta genera el comprobante a obra social o particular con los códigos de nomenclador, sin doble carga.",
        icono: "cash",
      },
      {
        titulo: "Pacientes y seguimiento",
        texto:
          "Turnos históricos, controles pendientes y lista de pacientes que no vuelven, para reactivarlos.",
        icono: "heart",
      },
      {
        titulo: "Reportes de gestión",
        texto:
          "Ocupación por profesional, prestaciones por obra social, morosidad y evolución mensual.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Recepción",
        texto: "Agenda turnos, confirma autorizaciones y cobra el copago.",
      },
      {
        rol: "Profesional",
        texto: "Ve su agenda y registra la consulta en la ficha, en segundos.",
      },
      {
        rol: "Administración",
        texto: "Controla facturación por obra social, rendiciones y reportes.",
      },
    ],
    flujoIntro: "El circuito completo de una consulta",
    flujo: [
      "El paciente pide turno y la agenda lo confirma",
      "Llega recordatorio automático el día anterior",
      "El profesional registra la consulta en la historia clínica",
      "La prestación queda marcada para facturar a obra social",
      "La factura sale sin cargar datos otra vez",
      "El reporte de ocupación se actualiza solo",
    ],
    adaptacionIntro:
      "Cada clínica atiende distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Tenés más de una sede",
        entonces:
          "Agenda y pacientes compartidos entre sedes, con facturación y reportes por sede.",
      },
      {
        si: "Atienden convenios con empresas",
        entonces: "Facturación por convenio con aranceles propios y control de cupos.",
      },
      {
        si: "Hacen prácticas o laboratorio",
        entonces:
          "Sumamos órdenes de prácticas, resultados adjuntos a la ficha y control de insumos.",
      },
      {
        si: "Querés que el paciente saque turno solo",
        entonces:
          "Agenda online con los horarios disponibles de cada profesional y confirmación automática.",
      },
    ],
    arranque:
      "Podés arrancar con agenda e historia clínica, y sumar obra social o reportes en una segunda etapa. El alcance lo definís vos.",
    analisis:
      "Miramos cómo se agenda hoy, cómo se registra la consulta y cómo se factura a cada obra social.",
    ctaTitulo: "¿Querés ordenar turnos, fichas y facturación de tu clínica?",
    ctaTexto:
      "Contanos cómo funciona tu clínica y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, tengo una clínica o consultorio y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo funcione tu clínica. La primera charla es gratuita.",
  },

  dentistas: {
    nombre: "Dentistas",
    h1: "Software para Odontología",
    intro:
      "Te mostramos un sistema típico para una clínica dental: agenda con recordatorios, odontograma digital, plan de tratamiento con cuotas y facturación a obras sociales, conectados en un solo circuito. Es un ejemplo: el tuyo se define con tus sillones, tus tratamientos y tus pacientes.",
    seo: {
      title: "Software para Odontología",
      description:
        "Sistema de gestión para odontólogos: agenda de turnos, odontograma digital, planes de tratamiento, pacientes y facturación. Desarrollado a medida en Argentina.",
    },
    doloresLabel: "El día a día de una clínica dental sin sistema",
    dolores: [
      {
        titulo: "Turnos que se caen",
        texto:
          "El paciente se anota y no aparece. Sin recordatorios ni confirmación, la agenda queda llena de huecos que nadie rellena.",
      },
      {
        titulo: "El tratamiento vive en papel",
        texto:
          "El odontograma se dibuja a mano en cada visita y el plan queda en la ficha del cajón. Nadie sabe qué pieza se trató ni qué falta.",
      },
      {
        titulo: "Cuotas a mano",
        texto:
          "El plan se paga en partes y el control de lo cobrado queda en la cabeza o en un cuaderno. Cobrar de más o de menos pasa seguido.",
      },
      {
        titulo: "La obra social recién al final",
        texto:
          "Las autorizaciones y los formularios se arman cuando ya pasó todo, y cada error demora el pago otro mes.",
      },
    ],
    ejemploNombre: "Del turno al plan de tratamiento",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para una clínica dental: el paciente agenda, el profesional registra en el odontograma, el plan se cobra por cuotas y la obra social se factura sin doble carga. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Agenda por profesional",
        texto:
          "Turnos por sillón y profesional, con recordatorios automáticos por WhatsApp y lista de espera para rellenar cancelaciones.",
        icono: "calendar",
      },
      {
        titulo: "Odontograma digital",
        texto:
          "Cada pieza del paciente con su estado y su historia: carillas, conductos, implantes. Se marca tocando la pantalla, no a mano.",
        icono: "activity",
      },
      {
        titulo: "Plan de tratamiento y cuotas",
        texto:
          "El plan se arma por etapas con precio total y cuotas. El sistema marca qué está cobrado, qué queda y avisa cada vencimiento.",
        icono: "file",
      },
      {
        titulo: "Obras sociales y autorizaciones",
        texto:
          "Prestaciones por obra social con aranceles y autorizaciones con vencimiento, conectadas a los turnos.",
        icono: "shield",
      },
      {
        titulo: "Facturación integrada",
        texto:
          "La práctica realizada genera el comprobante contra el plan o la obra social, sin cargar datos dos veces.",
        icono: "cash",
      },
      {
        titulo: "Historial por paciente",
        texto:
          "Radiografías y fotos adjuntas a la ficha, con todo lo realizado por fecha y por pieza.",
        icono: "folder",
      },
    ],
    roles: [
      {
        rol: "Recepción",
        texto: "Agenda, confirma turnos, cobra cuotas y sigue el plan de cada paciente.",
      },
      {
        rol: "Dentista",
        texto: "Registra en el odontograma y arma el plan de tratamiento desde el sillón.",
      },
      {
        rol: "Administración",
        texto: "Controla obras sociales, autorizaciones y facturación.",
      },
    ],
    flujoIntro: "El circuito de un paciente nuevo",
    flujo: [
      "Pide turno y la agenda lo ubica en el primer hueco",
      "Llega recordatorio automático la víspera",
      "El dentista registra el diagnóstico en el odontograma",
      "Se arma el plan de tratamiento con cuotas",
      "Cada visita marca lo realizado y lo cobrado",
      "La obra social se factura sin doble carga",
    ],
    adaptacionIntro:
      "Cada clínica dental trabaja distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Tenés varios profesionales o sillones",
        entonces: "Agenda y odontograma por profesional y sillón, con horarios propios.",
      },
      {
        si: "Hacés ortodoncia o tratamientos largos",
        entonces:
          "Control de tratamientos de meses: etapas, pagos parciales y seguimiento de aparatología.",
      },
      {
        si: "Querés que el paciente saque turno solo",
        entonces:
          "Agenda online con los horarios disponibles y confirmación automática.",
      },
      {
        si: "Atendés particulares y obras sociales juntos",
        entonces: "Aranceles por obra social y lista de precios particular en la misma ficha.",
      },
    ],
    arranque:
      "Podés arrancar con agenda e historial de pacientes, y sumar odontograma o cuotas en una segunda etapa. El alcance lo definís vos.",
    analisis:
      "Miramos cómo agendás hoy, cómo registrás los tratamientos y cómo cobrás las cuotas.",
    ctaTitulo: "¿Querés tu agenda y tus tratamientos en un solo lugar?",
    ctaTexto:
      "Contanos cómo funciona tu clínica dental y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, tengo una clínica dental y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo trabaje tu clínica. La primera charla es gratuita.",
  },

  veterinarias: {
    nombre: "Veterinarias",
    h1: "Software para Veterinarias",
    intro:
      "Te mostramos un sistema típico para una veterinaria con consultorio y venta de productos: turnos, historia clínica por mascota, vacunas con recordatorios y stock de medicamentos conectado a las consultas. Es un ejemplo: el tuyo se define con tu equipo, tus pacientes y tu mostrador.",
    seo: {
      title: "Software para Veterinarias",
      description:
        "Sistema de gestión para veterinarias: turnos, historial de mascotas, vacunas con recordatorios, stock de medicamentos y facturación. Desarrollado a medida en Argentina.",
    },
    doloresLabel: "El día a día de una veterinaria sin sistema",
    dolores: [
      {
        titulo: "El historial está en carpetas",
        texto:
          "Cada mascota tiene una ficha de papel. Para saber qué vacuna le falta hay que buscar la carpeta y descifrar letra de médico.",
      },
      {
        titulo: "Los refuerzos se olvidan",
        texto:
          "El dueño recuerda la vacuna cuando ya pasó el tiempo. Nadie le avisó: no hay forma de seguir a cada paciente.",
      },
      {
        titulo: "Medicamentos sin control",
        texto:
          "El stock se descuenta tarde, se vence sin aviso y cuando falta un fármaco para una urgencia ya es tarde.",
      },
      {
        titulo: "La venta y la consulta van separadas",
        texto:
          "La consulta se cobra acá, el antipulgas se cobra allá, y el cierre del día es un puzzle que hay que reconstruir.",
      },
    ],
    ejemploNombre: "De la consulta a la venta",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para una veterinaria: la mascota tiene su historia, la consulta genera el recordatorio de la próxima vacuna y la venta de medicamentos descuenta stock sola. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Turnos y consultas",
        texto:
          "Agenda por profesional y tipo de consulta, con recordatorios al dueño por WhatsApp e historial de cada visita.",
        icono: "calendar",
      },
      {
        titulo: "Historia clínica por mascota",
        texto:
          "Ficha del paciente con dueño, especie, peso y evolución: vacunas, desparasitaciones, cirugías y alergias. Buscable por mascota o por dueño.",
        icono: "paw",
      },
      {
        titulo: "Vacunas y recordatorios",
        texto:
          "Calendario de vacunas por mascota con avisos automáticos al dueño cuando se acerca el refuerzo o el control.",
        icono: "bell",
      },
      {
        titulo: "Stock de medicamentos",
        texto:
          "Inventario con lote y vencimiento, alertas de stock mínimo y descuento automático de lo usado en cada consulta.",
        icono: "box",
      },
      {
        titulo: "Punto de venta integrado",
        texto:
          "La consulta y los productos se cobran en la misma operación, con facturación electrónica conectada.",
        icono: "cash",
      },
      {
        titulo: "Reportes",
        texto:
          "Pacientes recurrentes, productos más vendidos e ingresos por profesional y por tipo de consulta.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Recepción",
        texto: "Agenda turnos, avisa refuerzos y cobra la consulta junto con los productos.",
      },
      {
        rol: "Veterinario",
        texto: "Registra la evolución en la ficha de la mascota y marca las vacunas aplicadas.",
      },
      {
        rol: "Dueño",
        texto: "Controla stock, vencimientos y los números del mes.",
      },
    ],
    flujoIntro: "Una visita al consultorio, de punta a punta",
    flujo: [
      "El dueño pide turno y la agenda lo confirma",
      "El veterinario abre la ficha de la mascota",
      "Registra la consulta y aplica la vacuna",
      "El sistema agenda el próximo refuerzo",
      "El medicamento usado descuenta stock",
      "Consulta y productos se cobran juntos y facturan solos",
    ],
    adaptacionIntro:
      "Cada veterinaria funciona distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Tenés peluquería o grooming",
        entonces:
          "Sumamos turnos de grooming con su propia agenda, estado de cada mascota y aviso de «ya está listo».",
      },
      {
        si: "Hacés internación o cirugías",
        entonces:
          "Seguimiento de pacientes internados con evolución diaria, medicación horaria y parte médico.",
      },
      {
        si: "Hacés visitas a domicilio o atención en campo",
        entonces: "Agenda móvil con zona y fichas disponibles sin conexión.",
      },
      {
        si: "Vendés alimentos por repetición o suscripción",
        entonces: "Fichas de clientes con compras recurrentes y avisos de reposición.",
      },
    ],
    arranque:
      "Podés arrancar con fichas y turnos, y sumar stock o punto de venta en una segunda etapa. El alcance lo definís vos.",
    analisis:
      "Miramos cómo se agenda hoy, cómo se lleva el historial de cada mascota y cómo se cobra.",
    ctaTitulo: "¿Querés el historial de cada mascota a un clic?",
    ctaTexto:
      "Contanos cómo funciona tu veterinaria y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, tengo una veterinaria y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo funcione tu veterinaria. La primera charla es gratuita.",
  },

  nutricionistas: {
    nombre: "Nutricionistas",
    h1: "Software para Nutricionistas",
    intro:
      "Te mostramos un sistema típico para un consultorio de nutrición: agenda con recordatorios, ficha antropométrica, planes alimentarios versionados y seguimiento entre consultas, todo en el mismo lugar. Es un ejemplo: el tuyo se define con tu forma de acompañar pacientes.",
    seo: {
      title: "Software para Nutricionistas",
      description:
        "Sistema de gestión para nutricionistas: turnos, ficha antropométrica, planes alimentarios versionados y seguimiento de pacientes. Desarrollado a medida en Argentina.",
    },
    doloresLabel: "El día a día de un consultorio de nutrición sin sistema",
    dolores: [
      {
        titulo: "El seguimiento es un cuaderno",
        texto:
          "El peso y las medidas quedan anotados en cualquier lado. Para ver la evolución hay que reconstruir la historia a mano.",
      },
      {
        titulo: "El plan se manda por WhatsApp",
        texto:
          "PDFs sueltos por chat, versiones mezcladas y cero control de qué plan recibió cada paciente.",
      },
      {
        titulo: "Cero seguimiento entre consultas",
        texto:
          "Entre turno y turno el paciente desaparece. No hay registro de comidas ni forma de acompañarlo a distancia.",
      },
      {
        titulo: "La agenda llena de huecos",
        texto:
          "Sin recordatorios ni confirmación, las inasistencias se comen el horario productivo de la semana.",
      },
    ],
    ejemploNombre: "De la primera consulta a la evolución",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para un consultorio de nutrición: la ficha guarda las medidas, el plan se versiona y el seguimiento entre consultas queda registrado en el mismo lugar. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Agenda con recordatorios",
        texto:
          "Turnos con confirmación y recordatorio automático, lista de espera y pacientes recurrentes.",
        icono: "calendar",
      },
      {
        titulo: "Ficha antropométrica",
        texto:
          "Peso, circunferencias y composición corporal por consulta, con curvas de evolución automáticas.",
        icono: "ruler",
      },
      {
        titulo: "Planes alimentarios",
        texto:
          "Planes creados y versionados por paciente: siempre ve el último desde un link, sin PDFs sueltos por chat.",
        icono: "apple",
      },
      {
        titulo: "Seguimiento entre consultas",
        texto:
          "Registro de comidas del paciente y notas del profesional entre turnos: el acompañamiento queda documentado.",
        icono: "message",
      },
      {
        titulo: "Objetivos y métricas",
        texto:
          "Objetivos por paciente con progreso visible: el paciente ve su avance y su adherencia al plan.",
        icono: "trending",
      },
      {
        titulo: "Historial completo",
        texto:
          "Todo lo conversado y recetado por fecha, para retomar siempre donde quedó.",
        icono: "folder",
      },
    ],
    roles: [
      {
        rol: "Nutricionista",
        texto: "Ve su agenda, actualiza fichas y planes, y hace el seguimiento.",
      },
      {
        rol: "Paciente",
        texto: "Consulta su plan y registra comidas desde el celular (opcional).",
      },
      {
        rol: "Administración",
        texto: "Turnos, cobros e inasistencias en un solo lugar.",
      },
    ],
    flujoIntro: "El circuito de un paciente",
    flujo: [
      "Primera consulta: se cargan medidas e historia alimentaria",
      "Se crea el primer plan versionado",
      "El paciente registra comidas entre consultas",
      "En la siguiente visita se comparan las curvas",
      "El plan se ajusta y se versiona otra vez",
      "El historial queda completo para retomar siempre",
    ],
    adaptacionIntro:
      "Cada profesional acompaña distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Atendés online",
        entonces:
          "Consultas por videollamada con la misma ficha y el mismo plan, y cobro de sesión online.",
      },
      {
        si: "Trabajás con deportistas",
        entonces: "Sumamos períodos de temporada, cargas de entrenamiento y objetivos deportivos.",
      },
      {
        si: "Atendés familias o grupos",
        entonces: "Fichas vinculadas con planes y horarios coordinados.",
      },
      {
        si: "Querés que el paciente vea todo desde el celular",
        entonces: "Portal del paciente con plan, progreso y mensajes.",
      },
    ],
    arranque:
      "Podés arrancar con agenda y ficha, y sumar seguimiento o portal de pacientes después. El alcance lo definís vos.",
    analisis:
      "Miramos cómo llevás las fichas hoy, cómo armás los planes y cómo seguís a tus pacientes.",
    ctaTitulo: "¿Querés tus pacientes y sus evoluciones en un solo lugar?",
    ctaTexto:
      "Contanos cómo trabajás y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, soy nutricionista y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según tu forma de acompañar pacientes. La primera charla es gratuita.",
  },

  gimnasios: {
    nombre: "Gimnasios",
    h1: "Software para Gimnasios",
    intro:
      "Te mostramos un sistema típico para un gimnasio con socios y clases: membresías, control de acceso con QR, cobros con control de mora y reservas de clases conectados en un solo flujo. Es un ejemplo: el tuyo se define con tu predio, tus planes y tu equipo.",
    seo: {
      title: "Software para Gimnasios",
      description:
        "Sistema de gestión para gimnasios: socios, membresías, control de acceso con QR, cobros, clases y reportes de retención. Desarrollado a medida en Argentina.",
    },
    doloresLabel: "El día a día de un gimnasio sin sistema",
    dolores: [
      {
        titulo: "No sabés quién debe",
        texto:
          "El Excel de cuotas siempre está desactualizado. El socio que debe tres meses entra igual y nadie lo nota.",
      },
      {
        titulo: "El ingreso se controla a ojo",
        texto:
          "Carnet, memoria o planilla al lado de la puerta: al mediodía ya nadie sabe quién pasó y quién no.",
      },
      {
        titulo: "Las clases se llenan mal",
        texto:
          "Las reservas para spinning llegan por WhatsApp y siempre hay alguien de más o de menos en la sala.",
      },
      {
        titulo: "Las bajas no se ven",
        texto:
          "El socio deja de venir y nadie lo nota hasta que la cuota no llega. Para entonces ya se fue.",
      },
    ],
    ejemploNombre: "Del ingreso a la cuota",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para un gimnasio: el socio entra con QR, el sistema valida al instante si está al día, y la cuota se cobra y registra sola. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Socios y planes",
        texto:
          "Ficha del socio con su plan (mensual, trimestral, por clase), alta, baja y estado de cuenta.",
        icono: "users",
      },
      {
        titulo: "Control de acceso",
        texto:
          "El socio ingresa con QR o huella y el sistema valida al instante si está al día. Sin tarea de puerta.",
        icono: "qr",
      },
      {
        titulo: "Cobros y mora",
        texto:
          "Cobro por débito automático, transferencia o link de pago. Panel de socios al día, por vencer y en mora, con avisos automáticos.",
        icono: "wallet",
      },
      {
        titulo: "Clases y reservas",
        texto:
          "Agenda de clases con cupos reales: el socio reserva desde el celular y el cupo se libera si no viene.",
        icono: "dumbbell",
      },
      {
        titulo: "Profesores y turnos",
        texto:
          "Horarios de cada profesor, clases dictadas y pago por clase o por hora.",
        icono: "clock",
      },
      {
        titulo: "Reportes de retención",
        texto:
          "Asistencia, cuotas cobradas, bajas y socios en riesgo de irse, mes a mes.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Recepción",
        texto: "Da de alta socios, cobra y controla la mora.",
      },
      {
        rol: "Socio",
        texto: "Reserva clases y paga su cuota desde el celular.",
      },
      {
        rol: "Dueño",
        texto: "Ve asistencia, cobros y retención en una pantalla.",
      },
    ],
    flujoIntro: "Un día del gimnasio con el sistema",
    flujo: [
      "El socio llega e ingresa con su QR",
      "El acceso valida si está al día al instante",
      "Si la cuota vence, el recordatorio sale solo",
      "Reserva su clase desde el celular con cupo real",
      "El profesor marca la asistencia",
      "El reporte del mes arma solo: cobros, asistencia y bajas",
    ],
    adaptacionIntro:
      "Cada gimnasio funciona distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Tenés más de una sede",
        entonces:
          "Membresías multi-sede con acceso y cobros discriminados por local.",
      },
      {
        si: "Vendés suplementos o indumentaria",
        entonces: "Punto de venta con stock, conectado a la cuenta del socio.",
      },
      {
        si: "Ofrecés entrenamientos personalizados",
        entonces: "Rutinas por socio con registro de progreso y turnos con trainer.",
      },
      {
        si: "Querés una app para el socio",
        entonces: "App con reservas, pagos, rutinas y notificaciones.",
      },
    ],
    arranque:
      "Podés arrancar con socios y cobros, y sumar control de acceso o reservas en una segunda etapa. El alcance lo definís vos.",
    analisis:
      "Miramos cómo controlás el ingreso hoy, cómo cobrás la cuota y cómo manejás las clases.",
    ctaTitulo: "¿Querés saber quién debe y quién entrena, en una pantalla?",
    ctaTexto:
      "Contanos cómo funciona tu gimnasio y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, tengo un gimnasio y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo funcione tu gimnasio. La primera charla es gratuita.",
  },

  talleres: {
    nombre: "Talleres",
    h1: "Software para Talleres Mecánicos",
    intro:
      "Te mostramos un sistema típico para un taller mecánico: orden de trabajo por patente, presupuesto con aprobación del cliente por WhatsApp, repuestos cargados a la OT y estado consultable en tiempo real. Es un ejemplo: el tuyo se define con tu taller, tus trabajos y tu equipo.",
    seo: {
      title: "Software para Talleres Mecánicos",
      description:
        "Sistema de gestión para talleres mecánicos: órdenes de trabajo por patente, presupuestos con aprobación, repuestos, historial por vehículo y facturación. Desarrollado a medida en Argentina.",
    },
    doloresLabel: "El día a día de un taller sin sistema",
    dolores: [
      {
        titulo: "La OT es un papel",
        texto:
          "El orden de trabajo se anota en una hoja que se pierde entre las demás. Nadie sabe en qué está cada auto.",
      },
      {
        titulo: "El presupuesto se aprueba de palabra",
        texto:
          "«Dale, hacelo» por WhatsApp, sin registro. Después vienen las discusiones de qué se había prometido y qué no.",
      },
      {
        titulo: "Repuestos a memoria",
        texto:
          "El mecánico pide el repuesto, llega y nadie lo carga a la OT. El margen del trabajo se esfuma sin que nadie lo vea.",
      },
      {
        titulo: "El cliente llama cada dos horas",
        texto:
          "«¿Ya está?» es la pregunta del día, porque no hay forma de que vea el estado de su auto sin llamarte.",
      },
    ],
    ejemploNombre: "De la orden de trabajo a la factura",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para un taller: entra el auto por patente, se presupuesta, el cliente aprueba con un toque desde WhatsApp, el mecánico trabaja contra la OT y el cierre factura solo. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Orden de trabajo por patente",
        texto:
          "Cada auto entra con patente, cliente, diagnóstico y tareas. El estado se actualiza en vivo: en espera, en reparación, terminado.",
        icono: "wrench",
      },
      {
        titulo: "Presupuestos con aprobación",
        texto:
          "El presupuesto se arma desde la OT y se manda por WhatsApp con un link: el cliente aprueba con un toque y queda registrado.",
        icono: "file",
      },
      {
        titulo: "Repuestos y stock",
        texto:
          "Cada repuesto usado se carga a la OT y descuenta stock. Alertas de mínimo y pedidos a proveedor.",
        icono: "box",
      },
      {
        titulo: "Historial por vehículo",
        texto:
          "Todo lo hecho a cada auto por patente: la próxima visita ya sabe qué se le hizo y cuándo.",
        icono: "car",
      },
      {
        titulo: "Estado consultable",
        texto:
          "El cliente ve el avance de su auto desde un link, sin llamar: qué se está haciendo y qué falta.",
        icono: "phone",
      },
      {
        titulo: "Facturación integrada",
        texto:
          "El cierre de la OT arma la factura con las tareas y repuestos reales, sin cargar nada dos veces.",
        icono: "cash",
      },
    ],
    roles: [
      {
        rol: "Mostrador",
        texto: "Abre la OT, manda presupuestos y coordina la entrega.",
      },
      {
        rol: "Mecánico",
        texto: "Trabaja contra la OT, marca tareas y pide repuestos.",
      },
      {
        rol: "Dueño",
        texto:
          "Ve qué auto está en cada estado, qué factura está pendiente y el margen por trabajo.",
      },
    ],
    flujoIntro: "Un trabajo de punta a punta",
    flujo: [
      "Entra el auto y se abre la OT por patente",
      "Se arma el presupuesto con tareas y repuestos",
      "El cliente lo aprueba con un toque desde WhatsApp",
      "Los repuestos se cargan solos a la OT",
      "El mecánico marca cada tarea terminada",
      "El cierre arma la factura y el cliente retira",
    ],
    adaptacionIntro:
      "Cada taller trabaja distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Atendés flotas o empresas",
        entonces:
          "Cuentas corporativas con facturación mensual y órdenes de trabajo contra convenio.",
      },
      {
        si: "Tomás autos usados o hacés reventa",
        entonces:
          "Control de unidades con costo de reacondicionamiento y margen de reventa.",
      },
      {
        si: "Tenés más de una sucursal",
        entonces: "Órdenes y repuestos por sucursal con stock transferible entre locales.",
      },
      {
        si: "El taller tiene una especialidad",
        entonces:
          "Flujos y checklists propios de tu especialidad: neumáticos, aire acondicionado, electrónica.",
      },
    ],
    arranque:
      "Podés arrancar con órdenes de trabajo y presupuestos, y sumar stock o estado consultable después. El alcance lo definís vos.",
    analisis:
      "Miramos cómo levantás la orden hoy, cómo presupuestás y cómo controlás los repuestos.",
    ctaTitulo: "¿Querés saber en qué está cada auto sin preguntar?",
    ctaTexto:
      "Contanos cómo funciona tu taller y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, tengo un taller y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo funcione tu taller. La primera charla es gratuita.",
  },

  ferreterias: {
    nombre: "Ferreterías",
    h1: "Sistema para Ferreterías",
    intro:
      "Te mostramos un sistema típico para una ferretería con mostrador y depósito: punto de venta con código de barras, stock en tiempo real, cuentas corrientes y reposición a proveedores conectados. Es un ejemplo: el tuyo se define con tu catálogo, tu mostrador y tu gente.",
    seo: {
      title: "Sistema para Ferreterías",
      description:
        "Sistema de gestión para ferreterías: punto de venta con código de barras, inventario en tiempo real, cuentas corrientes, proveedores y reposición. Desarrollado a medida en Argentina.",
    },
    doloresLabel: "El día a día de una ferretería sin sistema",
    dolores: [
      {
        titulo: "El stock se cuenta una vez por año",
        texto:
          "Entre lo que falta y lo que sobró hay una brecha que nadie cierra hasta el inventario… si es que se hace alguna vez.",
      },
      {
        titulo: "El precio se busca a mano",
        texto:
          "El vendedor consulta una planilla o pregunta a otro. Cada venta demora y cada error de precio sale caro.",
      },
      {
        titulo: "La libreta de cuentas corrientes",
        texto:
          "El cliente fiado queda en una libreta o en la cabeza del dueño. Cobrar tarde o de más pasa seguido.",
      },
      {
        titulo: "La reposición llega tarde",
        texto:
          "Te enterás de que falta un ítem cuando el cliente lo pide y no está. El pedido al proveedor sale siempre tarde.",
      },
    ],
    ejemploNombre: "Del escáner al proveedor",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para una ferretería: se escanea, se factura, se descuenta stock y cuando un artículo llega al mínimo el sistema sugiere la compra al proveedor que mejor rinde. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Punto de venta con escáner",
        texto:
          "Venta rápida por código de barras: se escanea, se factura y se descuenta stock en la misma operación.",
        icono: "barcode",
      },
      {
        titulo: "Stock en tiempo real",
        texto:
          "Inventario por artículo con alertas de mínimo y ajustes por rotura o merma.",
        icono: "box",
      },
      {
        titulo: "Cuentas corrientes",
        texto:
          "Fichas de clientes con límite, saldo y resumen de cuenta. Cobranza registrada y avisos de vencimiento.",
        icono: "wallet",
      },
      {
        titulo: "Compras y proveedores",
        texto:
          "Órdenes de compra por proveedor, recepción contra pedido y control de facturas.",
        icono: "truck",
      },
      {
        titulo: "Reposición sugerida",
        texto:
          "Cuando un artículo llega al mínimo, el sistema arma el sugerido con el proveedor habitual y el histórico de rotación.",
        icono: "repeat",
      },
      {
        titulo: "Reportes de rotación",
        texto:
          "Qué se vende más, qué no gira, margen por familia y por proveedor.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Vendedor de mostrador",
        texto: "Escanea, cobra y factura sin consultar planillas.",
      },
      {
        rol: "Depósito / compras",
        texto: "Recibe mercadería, controla mínimos y arma los pedidos.",
      },
      {
        rol: "Dueño",
        texto: "Ve rotación, margen y cuentas corrientes en una pantalla.",
      },
    ],
    flujoIntro: "Una venta y su cadena completa",
    flujo: [
      "El cliente elige y el vendedor escanea",
      "La factura electrónica sale sola",
      "El stock se descuenta al instante",
      "Al llegar al mínimo, el sistema avisa",
      "Se arma el sugerido de compra al proveedor",
      "La recepción actualiza el stock otra vez",
    ],
    adaptacionIntro:
      "Cada ferretería vende distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Tenés más de un local",
        entonces: "Stock y ventas por sucursal con transferencias entre locales.",
      },
      {
        si: "Vendés mayorista y minorista",
        entonces: "Listas de precios por tipo de cliente y mínimos por bulto.",
      },
      {
        si: "Tomás pedidos por WhatsApp",
        entonces: "El pedido entra como reserva y se factura al despacharlo.",
      },
      {
        si: "Vendés por medida (cortes, cables, caños)",
        entonces: "Venta fraccionada con precio por metro o por kilo.",
      },
    ],
    arranque:
      "Podés arrancar con punto de venta y stock, y sumar cuentas corrientes o reposición cuando lo necesites. El alcance lo definís vos.",
    analisis:
      "Miramos cómo vendés hoy, cómo contás el stock y cómo manejás las cuentas de clientes.",
    ctaTitulo: "¿Querés el stock real sin contar de nuevo?",
    ctaTexto:
      "Contanos cómo funciona tu ferretería y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, tengo una ferretería y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo funcione tu ferretería. La primera charla es gratuita.",
  },

  inmobiliarias: {
    nombre: "Inmobiliarias",
    h1: "Software para Inmobiliarias",
    intro:
      "Te mostramos un sistema típico para una inmobiliaria con alquileres y ventas: cartera de propiedades con su estado, contratos con vencimientos, cobranza de alquileres y comisiones, conectados en un solo flujo. Es un ejemplo: el tuyo se define con tu cartera y tu equipo.",
    seo: {
      title: "Software para Inmobiliarias",
      description:
        "Sistema de gestión para inmobiliarias: cartera de propiedades, contratos y vencimientos, cobranza de alquileres, comisiones e interesados. Desarrollado a medida en Argentina, sin licencias genéricas.",
    },
    doloresLabel: "El día a día de una inmobiliaria sin sistema",
    dolores: [
      {
        titulo: "La cartera vive en carpetas",
        texto:
          "Las propiedades están en fotos de celular y planillas: saber qué está disponible, alquilada o en trámite es un trabajo arqueológico.",
      },
      {
        titulo: "Los vencimientos explotan",
        texto:
          "Contratos, garantías y ajustes se vencen sin aviso. Te enterás cuando el inquilino avisa… o cuando ya es tarde.",
      },
      {
        titulo: "La cobranza es un pergamino",
        texto:
          "Quién pagó, quién debe y quién se atrasó: ese mapa solo existe en la cabeza de una persona. Si falta, se para todo.",
      },
      {
        titulo: "El interesado se enfría",
        texto:
          "Llegan consultas de varios lados y nadie hace seguimiento. El comprador que casi era se enfría y se va con otro.",
      },
    ],
    ejemploNombre: "De la propiedad al cobro",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para una inmobiliaria: la propiedad con su estado, el contrato con sus vencimientos, el cobro del alquiler y la comisión, en un solo flujo. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Cartera de propiedades",
        texto:
          "Cada propiedad con su estado (disponible, alquilada, en venta, reservada), dueño, fotos, precio y responsable.",
        icono: "house",
      },
      {
        titulo: "Interesados y matchs",
        texto:
          "Registro de interesados con qué buscan y presupuesto. El sistema cruza cada propiedad nueva con los interesados que calzan.",
        icono: "search",
      },
      {
        titulo: "Contratos y vencimientos",
        texto:
          "Contratos de alquiler con fecha, ajuste, garantías y alertas antes de cada vencimiento.",
        icono: "file",
      },
      {
        titulo: "Cobranza de alquileres",
        texto:
          "Liquidación mensual por propiedad: quién pagó, quién debe, expensas y comisión inmobiliaria discriminada.",
        icono: "wallet",
      },
      {
        titulo: "Comisiones",
        texto:
          "Honorarios por operación cerrada con estado y liquidación por agente.",
        icono: "badge",
      },
      {
        titulo: "Reportes",
        texto:
          "Cartera activa, morosidad, comisiones cobradas y rendimiento de cada agente.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Agente",
        texto:
          "Carga propiedades e interesados, y hace el seguimiento de cada operación.",
      },
      {
        rol: "Administración",
        texto: "Contratos, cobranzas, liquidaciones y comisiones.",
      },
      {
        rol: "Dueño",
        texto: "Ve la cartera completa, la morosidad y los números del mes.",
      },
    ],
    flujoIntro: "Una propiedad alquilada, de punta a punta",
    flujo: [
      "Entra la propiedad a la cartera con su estado",
      "El match avisa qué interesados calzan",
      "Se firma el contrato con los vencimientos cargados",
      "Cada mes se liquida: alquiler, expensas, comisión",
      "El cobro queda registrado por propiedad",
      "El vencimiento del contrato avisa antes de tiempo",
    ],
    adaptacionIntro:
      "Cada inmobiliaria administra distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Administrás consorcios además de alquileres",
        entonces:
          "Sumamos expensas por unidad, fondos del edificio y proveedores del consorcio.",
      },
      {
        si: "Publicás en portales",
        entonces: "Sincronización de tu cartera con los portales que ya usás.",
      },
      {
        si: "Trabajás con varios agentes y comisiones distintas",
        entonces:
          "Comisiones por agente con reglas según el tipo de operación.",
      },
      {
        si: "Tenés varias sucursales",
        entonces: "Cartera compartida con operaciones por sucursal.",
      },
    ],
    arranque:
      "Podés arrancar con cartera y contratos, y sumar cobranza o comisiones en una segunda etapa. El alcance lo definís vos.",
    analisis:
      "Miramos cómo llevás la cartera hoy, los contratos y la cobranza de cada mes.",
    ctaTitulo: "¿Querés toda tu cartera y tus cobros en un solo lugar?",
    ctaTexto:
      "Contanos cómo funciona tu inmobiliaria y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, tengo una inmobiliaria y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo administres tu cartera. La primera charla es gratuita.",
  },

  concesionarias: {
    nombre: "Concesionarias",
    h1: "Software para Concesionarias",
    intro:
      "Te mostramos un sistema típico para una concesionaria: stock de unidades con su estado, pipeline de ventas por vendedor, test drives y trámites de transferencia conectados. Es un ejemplo: el tuyo se define con tu operación y tu equipo comercial.",
    seo: {
      title: "Software para Concesionarias",
      description:
        "Sistema de gestión para concesionarias: stock de unidades, pipeline de ventas, test drives, reservas, trámites de transferencia y comisiones. Desarrollado a medida en Argentina.",
    },
    doloresLabel: "El día a día de una concesionaria sin sistema",
    dolores: [
      {
        titulo: "El stock de unidades es un Excel",
        texto:
          "Qué 0km quedó disponible, qué usado se tomó y qué está reservado: todo en planillas que nadie actualiza a tiempo.",
      },
      {
        titulo: "El pipeline vive en el cuaderno del vendedor",
        texto:
          "Quién consultó, quién hizo test drive y quién está por cerrar: si el vendedor falta un día, esa información no existe.",
      },
      {
        titulo: "Los trámites a manual",
        texto:
          "Transferencias, patentes y formularios se siguen por WhatsApp y carpetas. Cada trámite es un misterio hasta que aparece.",
      },
      {
        titulo: "Nadie sabe qué vendedor rinde",
        texto:
          "Sin métricas por vendedor ni embudo real, el equipo comercial se maneja a sensación.",
      },
    ],
    ejemploNombre: "De la unidad a la transferencia",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para una concesionaria: la unidad entra al stock, el interesado avanza por el pipeline, hace el test drive, reserva con seña y cierra, y el trámite queda seguido hasta la transferencia. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Stock de unidades",
        texto:
          "Cada unidad con su estado: disponible, reservada, vendida, en trámite. Cero kilómetro y usados, con historial por vehículo.",
        icono: "car",
      },
      {
        titulo: "Pipeline de ventas",
        texto:
          "Cada interesado en su etapa: consulta, test drive, negociación, cierre. Nada se pierde si el vendedor falta.",
        icono: "trending",
      },
      {
        titulo: "Test drives",
        texto:
          "Agenda de pruebas con unidad, vendedor y feedback del interesado registrado.",
        icono: "key",
      },
      {
        titulo: "Reservas y señas",
        texto:
          "Reserva de la unidad con seña registrada, vencimiento y liberación automática si no se concreta.",
        icono: "wallet",
      },
      {
        titulo: "Trámites y transferencias",
        texto:
          "Seguimiento del trámite: patente, transferencia y formularios, con estado y responsable.",
        icono: "file",
      },
      {
        titulo: "Comisiones y métricas",
        texto:
          "Cierre por vendedor, tiempo promedio de venta y embudo del mes.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Vendedor",
        texto: "Carga interesados, agenda test drives y sigue su pipeline.",
      },
      {
        rol: "Jefe de ventas",
        texto: "Ve el embudo completo, asigna y controla reservas.",
      },
      {
        rol: "Administración",
        texto: "Facturación, trámites y comisiones de cada operación.",
      },
    ],
    flujoIntro: "Una venta, de la consulta a la transferencia",
    flujo: [
      "La unidad entra al stock con su estado",
      "Llega el interesado y se carga al pipeline",
      "Se agenda y registra el test drive",
      "La seña reserva la unidad",
      "La venta cierra y arranca el trámite",
      "La transferencia queda seguida hasta el final",
    ],
    adaptacionIntro:
      "Cada concesionaria vende distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Tomás usados como parte de pago",
        entonces:
          "Tasación de la unidad tomada con costo de reacondicionamiento y margen de reventa.",
      },
      {
        si: "Ofrecés financiación o planes",
        entonces:
          "Simulación de planes y cuotas con aprobación y seguimiento de cada operación.",
      },
      {
        si: "Tenés taller o service posventa",
        entonces:
          "Sumamos órdenes de trabajo y service por cliente con el historial de la unidad.",
      },
      {
        si: "Vendés repuestos y accesorios",
        entonces: "Punto de venta con stock conectado a la cuenta del cliente.",
      },
    ],
    arranque:
      "Podés arrancar con stock y pipeline, y sumar trámites o comisiones después. El alcance lo definís vos.",
    analisis:
      "Miramos cómo llevás el stock de unidades, cómo trabaja tu equipo de ventas y cómo seguís los trámites.",
    ctaTitulo: "¿Querés tu embudo y tu stock en una pantalla?",
    ctaTexto:
      "Contanos cómo funciona tu concesionaria y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, tengo una concesionaria y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo funcione tu operación. La primera charla es gratuita.",
  },

  hoteles: {
    nombre: "Hoteles",
    h1: "Software para Hoteles",
    intro:
      "Te mostramos un sistema típico para un hotel: reservas y calendario de habitaciones, check-in y check-out, housekeeping y consumos cargados a la cuenta del huésped, conectados en un solo flujo. Es un ejemplo: el tuyo se define con tu propiedad y tu equipo.",
    seo: {
      title: "Software para Hoteles",
      description:
        "Sistema de gestión para hoteles: reservas y calendario de disponibilidad, check-in y check-out, housekeeping, consumos y facturación. Desarrollado a medida en Argentina.",
    },
    doloresLabel: "El día a día de un hotel sin sistema",
    dolores: [
      {
        titulo: "La disponibilidad es un cuaderno",
        texto:
          "Las reservas llegan por WhatsApp, teléfono y de paso, y el mapa de habitaciones vive en un cuaderno. El overbooking es cuestión de suerte.",
      },
      {
        titulo: "El check-in eterno",
        texto:
          "Registrar al huésped a mano con documento y planillas hace que la recepción se atasque justo cuando llegan todos juntos.",
      },
      {
        titulo: "El consumo no se carga",
        texto:
          "El frigobar y el bar se anotan… a veces. Al hacer el check-out hay que reconstruir la cuenta pieza por pieza.",
      },
      {
        titulo: "La limpieza va a ciegas",
        texto:
          "Housekeeping no sabe qué habitación se libera ni cuál ya está lista hasta que alguien baja a avisar.",
      },
    ],
    ejemploNombre: "De la reserva al check-out",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para un hotel: la reserva entra al calendario, el check-in abre la cuenta del huésped, los consumos se cargan solos y el check-out cierra todo en una factura. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Reservas y calendario",
        texto:
          "Calendario de habitaciones con disponibilidad real por fecha y tipo. La reserva entre desde la web, WhatsApp o recepción al mismo calendario.",
        icono: "calendar",
      },
      {
        titulo: "Check-in y check-out",
        texto:
          "Registro del huésped con documento y datos fiscales en segundos, y apertura de la cuenta de la estadía.",
        icono: "key",
      },
      {
        titulo: "Housekeeping",
        texto:
          "El equipo ve qué habitaciones se liberan hoy, cuáles están en limpieza y cuáles listas, en tiempo real.",
        icono: "bed",
      },
      {
        titulo: "Consumos y extras",
        texto:
          "Frigobar, bar, lavandería: todo se carga a la cuenta del huésped con un toque, desde cualquier sector.",
        icono: "cart",
      },
      {
        titulo: "Tarifas y temporadas",
        texto:
          "Tarifas por tipo de habitación y temporada, con promociones y tarifas especiales por canal.",
        icono: "tag",
      },
      {
        titulo: "Facturación del cierre",
        texto:
          "El check-out junta estadía y consumos en una sola factura, sin cargar nada dos veces.",
        icono: "cash",
      },
    ],
    roles: [
      {
        rol: "Recepción",
        texto: "Reservas, check-in y check-out, y cuenta del huésped.",
      },
      {
        rol: "Housekeeping",
        texto: "Ve y actualiza el estado de cada habitación.",
      },
      {
        rol: "Administración",
        texto: "Tarifas, ocupación, facturación y reportes.",
      },
    ],
    flujoIntro: "Una estadía, de punta a punta",
    flujo: [
      "La reserva entra al calendario central",
      "El check-in abre la cuenta del huésped",
      "Housekeeping ve la habitación ocupada",
      "Los consumos se cargan a la cuenta",
      "El check-out junta todo en una factura",
      "La habitación queda marcada para limpiar",
    ],
    adaptacionIntro:
      "Cada propiedad recibe distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Recibís reservas de Booking u otros canales",
        entonces:
          "Sincronización de disponibilidad con los canales que ya usás.",
      },
      {
        si: "Tenés más de una propiedad",
        entonces: "Calendarios y reportes por propiedad en el mismo sistema.",
      },
      {
        si: "Tenés restaurante o desayuno",
        entonces:
          "Consumos del restaurante cargados directo a la cuenta de la estadía.",
      },
      {
        si: "Alquilás day use además de noche",
        entonces:
          "Tarifas y disponibilidad para estadías cortas de día, en el mismo calendario.",
      },
    ],
    arranque:
      "Podés arrancar con reservas y check-in/check-out, y sumar housekeeping o consumos después. El alcance lo definís vos.",
    analisis:
      "Miramos cómo recibís reservas hoy, cómo hacés el check-in y cómo se cargan los consumos.",
    ctaTitulo: "¿Querés tu ocupación real en un calendario?",
    ctaTexto:
      "Contanos cómo funciona tu hotel y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, tengo un hotel y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo funcione tu propiedad. La primera charla es gratuita.",
  },

  "estudios-juridicos": {
    nombre: "Estudios Jurídicos",
    h1: "Software para Estudios Jurídicos",
    intro:
      "Te mostramos un sistema típico para un estudio jurídico: expedientes con sus partes y movimientos, plazos procesales con alertas, agenda de audiencias y honorarios, conectados en un solo lugar. Es un ejemplo: el tuyo se define con tu práctica y tu equipo.",
    seo: {
      title: "Software para Estudios Jurídicos",
      description:
        "Sistema de gestión para abogados: expedientes, plazos procesales con alertas, audiencias, honorarios y documentación legal. Desarrollado a medida en Argentina.",
    },
    doloresLabel: "El día a día de un estudio sin sistema",
    dolores: [
      {
        titulo: "Los plazos se anotan donde se puede",
        texto:
          "Vencimientos en agendas sueltas, notas al margen y memoria. Un plazo corrido perdido puede costar un caso entero.",
      },
      {
        titulo: "El expediente es una pila",
        texto:
          "Carpetas físicas y escaneos sin orden: encontrar el último movimiento de una causa es un trabajo arqueológico.",
      },
      {
        titulo: "Los honorarios a divisa manual",
        texto:
          "Quién pagó adelanto, qué causa quedó impaga y qué corresponde liquidar: nadie lo sabe con exactitud.",
      },
      {
        titulo: "Cada abogado tiene su sistema",
        texto:
          "Cada uno lleva sus causas a su manera. Si falta alguien, el resto no puede cubrirlo sin empezar de cero.",
      },
    ],
    ejemploNombre: "De la causa al honorario",
    ejemploIntro:
      "Este es un ejemplo de sistema de alcance intermedio para un estudio jurídico: el expediente con sus partes y movimientos, los plazos calculados y alertados, las audiencias en agenda y los honorarios por caso. Sirve como punto de partida para pensar el tuyo.",
    modulos: [
      {
        titulo: "Expedientes y causas",
        texto:
          "Cada causa con su carátula, fuero, juzgado, partes y estado, y todos sus movimientos ordenados por fecha.",
        icono: "folder",
      },
      {
        titulo: "Plazos procesales con alertas",
        texto:
          "El sistema calcula los plazos con las reglas que definas (días hábiles, corridos) y alerta con la anticipación que configures.",
        icono: "timer",
      },
      {
        titulo: "Clientes y contrapartes",
        texto:
          "Ficha del cliente con sus causas y la contraparte siempre identificada en cada expediente.",
        icono: "users",
      },
      {
        titulo: "Agenda de audiencias",
        texto:
          "Audiencias, vencimientos y reuniones por abogado, con avisos y vista completa del estudio.",
        icono: "calendar",
      },
      {
        titulo: "Honorarios y adelantos",
        texto:
          "Honorarios por causa, adelantos registrados y liquidaciones, con estado de pago.",
        icono: "wallet",
      },
      {
        titulo: "Documentos y plantillas",
        texto:
          "Escritos y documentos con plantillas reutilizables, adjuntos a cada causa.",
        icono: "file",
      },
    ],
    roles: [
      {
        rol: "Abogado",
        texto: "Ve sus causas, plazos y audiencias, y carga los movimientos.",
      },
      {
        rol: "Administración",
        texto: "Clientes, honorarios, adelantos y facturación.",
      },
      {
        rol: "Socio / director",
        texto: "La actividad completa del estudio en una pantalla.",
      },
    ],
    flujoIntro: "Una causa, de la entrada al cierre",
    flujo: [
      "Entra la causa con carátula, partes y fuero",
      "Los plazos se calculan y quedan alertados",
      "Cada movimiento queda registrado en el expediente",
      "Las audiencias entran a la agenda del estudio",
      "El honorario se presupuesta y se siguen los pagos",
      "El cierre deja la causa archivada y consultable",
    ],
    adaptacionIntro:
      "Cada estudio practica distinto. Estas son las variantes que más surgen cuando definimos el sistema juntos:",
    variantes: [
      {
        si: "Trabajás con notificaciones electrónicas",
        entonces:
          "Integración con el sistema de notificaciones del fuero para descargar cédulas directo a la causa.",
      },
      {
        si: "El cliente quiere seguir su caso",
        entonces:
          "Portal del cliente con estado del expediente y próximos pasos.",
      },
      {
        si: "El estudio reparte tareas",
        entonces:
          "Asignación por abogado con control de carga y vencimiento por responsable.",
      },
      {
        si: "Llevás causas de varios fueros",
        entonces: "Reglas de plazos por fuero, cada una configurada por separado.",
      },
    ],
    arranque:
      "Podés arrancar con expedientes y plazos, y sumar honorarios o portal del cliente después. El alcance lo definís vos.",
    analisis:
      "Miramos cómo llevás los expedientes hoy, cómo controlás los plazos y cómo liquidás honorarios.",
    ctaTitulo: "¿Querés tus causas y tus plazos bajo control?",
    ctaTexto:
      "Contanos cómo funciona tu estudio y te armamos una propuesta con los módulos que necesitás.",
    contactoMensaje:
      "Hola, tengo un estudio jurídico y me interesa un sistema de gestión a medida.",
    disclaimer:
      "* Este ejemplo es un punto de partida, no un paquete cerrado: tu sistema se define contigo, según cómo practique tu estudio. La primera charla es gratuita.",
  },
};
