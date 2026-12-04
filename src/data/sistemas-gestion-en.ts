import type { SectorTexts } from "./sistemas-gestion-types";

/**
 * English content for the 13 industry pages.
 * Canonical key = Spanish slug (same keys as CONTENIDO_ES).
 */
export const CONTENIDO_EN: Record<string, SectorTexts> = {
  restaurantes: {
    nombre: "Restaurants",
    h1: "Restaurant Management System",
    intro:
      "Here's a typical system for a restaurant with dining room and kitchen: table orders, kitchen display, cost per dish, QR menu, register and billing, all connected in one flow. It's a starting-point example: yours gets defined by your menu, your team and your operation.",
    seo: {
      title: "Restaurant Management System",
      description:
        "Custom restaurant management software: table orders, kitchen display, recipes and cost per dish, QR menu, billing and reports. Built from scratch in Argentina, no commissions or templates.",
    },
    doloresLabel: "A restaurant's day without a system",
    dolores: [
      {
        titulo: "The order travels on paper",
        texto:
          "The waiter writes it down, walks it to the kitchen and hopes. Orders get lost, run late, and nobody knows which table is waiting on what.",
      },
      {
        titulo: "You don't know which dish makes money",
        texto:
          "The cost of each dish lives in the chef's head or an old spreadsheet. One ingredient price changes and your margin is silently outdated.",
      },
      {
        titulo: "Inventory is eyeballed",
        texto:
          "You find out an ingredient is missing when the guest already ordered it. And stock expires because nobody saw the warning.",
      },
      {
        titulo: "The register doesn't match the kitchen",
        texto:
          "Closing the day means reconciling tickets, tips and invoices by hand. You only know if you made money at midnight.",
      },
    ],
    ejemploNombre: "From the order to the register",
    ejemploIntro:
      "This is a mid-scope example system for a full-service restaurant: it connects the guest's order, the kitchen and the end-of-day close in a single flow. Use it as a starting point to think about yours — then we choose the modules together.",
    modulos: [
      {
        titulo: "Table orders",
        texto:
          "The waiter enters the order on a tablet or phone. Every table shows its consumption and status in real time: nobody asks \"who ordered what?\".",
        icono: "clipboard",
      },
      {
        titulo: "Kitchen display",
        texto:
          "The kitchen receives orders sorted by time and table, with elapsed time on screen. Marks \"ready\" and the waiter sees it instantly.",
        icono: "flame",
      },
      {
        titulo: "Recipes and cost per dish",
        texto:
          "Each dish has its recipe with ingredients and quantities. When it sells, stock is deducted and the margin recalculates itself.",
        icono: "book",
      },
      {
        titulo: "QR menu",
        texto:
          "Guests scan and see the menu with prices and photos updated by the second. Changing a price requires zero reprints.",
        icono: "qr",
      },
      {
        titulo: "Register and e-invoicing",
        texto:
          "Closing a table generates the ticket and the invoice connected to your invoicing provider — no double data entry.",
        icono: "cash",
      },
      {
        titulo: "Daily reports",
        texto:
          "At close you already have: best-selling dishes, margin per dish, sales per waiter and ingredient usage. No spreadsheets.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Waiter",
        texto: "Takes the order, tracks table status and closes the bill.",
      },
      {
        rol: "Kitchen",
        texto: "Sees orders arrive in sequence, marks dishes ready, watches the clock.",
      },
      {
        rol: "Manager / owner",
        texto: "Updates menu and prices, checks register, margin and daily reports.",
      },
    ],
    flujoIntro: "How it all connects during a shift",
    flujo: [
      "The waiter opens the table and enters the order",
      "The order shows up on the kitchen display instantly",
      "Kitchen marks \"ready\" and the waiter sees it",
      "Closing generates ticket and electronic invoice",
      "Ingredient stock is deducted automatically",
      "The daily report is ready with no spreadsheets",
    ],
    adaptacionIntro:
      "No two restaurants operate the same. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You do your own delivery or use apps",
        entonces:
          "We add an online ordering module: the order comes in, prints in the kitchen and deducts stock just like the dining room.",
      },
      {
        si: "You have more than one dining room or location",
        entonces:
          "Register and stock per branch, with consolidated reports to compare how each one performs.",
      },
      {
        si: "Your menu changes with the season",
        entonces:
          "Menus with scheduled validity and costs recalculated from current ingredient prices.",
      },
      {
        si: "You have corporate clients or house accounts",
        entonces:
          "Client profiles with consumption history, credit limit and monthly statement.",
      },
    ],
    arranque:
      "You don't need to start with everything: begin with orders, register and billing, and add recipes or delivery once it's running. You define the scope.",
    analisis:
      "We look at how orders leave the kitchen today, what your best sellers are and how you close the register.",
    ctaTitulo: "Want to see what your restaurant's system would look like?",
    ctaTexto:
      "Tell us how you work and we'll put together a proposal with the modules your operation needs.",
    contactoMensaje:
      "Hi, I run a restaurant and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on what your restaurant needs. The first conversation is free.",
  },

  construccion: {
    nombre: "Construction",
    h1: "Construction Management Software",
    intro:
      "Here's a typical system for a construction company running several projects at once: budget by line item, purchases against budget, suppliers and progress billing connected, with real cost always visible. It's an example: yours gets defined by your projects and the way you work.",
    seo: {
      title: "Construction Management Software",
      description:
        "Custom construction management software: project tracking, budgets by line item, purchases, suppliers and progress billing. Built from scratch in Argentina, no generic licenses.",
    },
    doloresLabel: "A construction company's day without a system",
    dolores: [
      {
        titulo: "The budget gets old in a month",
        texto:
          "The project is quoted in Excel and nobody updates material prices afterwards. By the time you notice, the margin is gone.",
      },
      {
        titulo: "Purchases with no project control",
        texto:
          "The site manager buys, admin gets the invoice weeks later and nobody knows which line item to charge it to.",
      },
      {
        titulo: "Progress billing always late",
        texto:
          "Work gets certified late, invoiced late, and the project's cash flow always trails what was actually built.",
      },
      {
        titulo: "Zero visibility of real cost",
        texto:
          "Every project is a different folder. To know if you made money you have to gather spreadsheets from three people.",
      },
    ],
    ejemploNombre: "From the line item to the real cost",
    ejemploIntro:
      "This is a mid-scope example system for a construction company handling multiple projects: what was budgeted, what was purchased and what was certified stay connected per project and per line item. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Projects and line items",
        texto:
          "Each project with its budget broken down by line item: labor, materials, equipment. What's executed compares against budget in real time.",
        icono: "building",
      },
      {
        titulo: "Purchase orders",
        texto:
          "Purchases logged against a project and a line item. Admin approves, the supplier delivers, and the cost lands where it belongs.",
        icono: "truck",
      },
      {
        titulo: "Suppliers and invoices",
        texto:
          "Invoices per supplier and per project with status: pending, paid, to certify. The detail of who owes you what, always at hand.",
        icono: "receipt",
      },
      {
        titulo: "Progress billing and payments",
        texto:
          "Tracking of work executed, certifications submitted and payments received, per project and period.",
        icono: "file",
      },
      {
        titulo: "Progress and deviations",
        texto:
          "Panel per project: percentage executed, cost deviation per line item and comparison against the original budget.",
        icono: "chart",
      },
      {
        titulo: "Consolidated reports",
        texto:
          "Every project in one screen: real cost, projected margin and cash for each one.",
        icono: "layers",
      },
    ],
    roles: [
      {
        rol: "Site manager",
        texto: "Logs purchases and progress from the phone, without driving back to the office.",
      },
      {
        rol: "Admin",
        texto: "Approves purchase orders, controls invoices and certifications.",
      },
      {
        rol: "Owner / management",
        texto: "Sees real cost and deviation for every project in one screen.",
      },
    ],
    flujoIntro: "How a purchase flows through the system",
    flujo: [
      "The line-item budget gets approved",
      "The site manager creates the purchase order",
      "Admin approves it and sends it to the supplier",
      "The invoice comes in charged to the project and line item",
      "The cost deviation updates instantly",
      "The certification is built from executed work",
    ],
    adaptacionIntro:
      "Every construction company administers differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You bid on public tenders",
        entonces:
          "We add tender files, bid documents and submission tracking with deadlines.",
      },
      {
        si: "You work with subcontractors and crews",
        entonces:
          "Contracts by trade, performance tracking and subcontractor certification, just like any other line item.",
      },
      {
        si: "You move materials between projects",
        entonces:
          "Material stock with transfers between projects and consumption charged to each one.",
      },
      {
        si: "You build and sell your own units",
        entonces:
          "We add unit sales with payment milestones, reservations and paperwork.",
      },
    ],
    arranque:
      "You can start with just budgeting and purchases per project, and add certifications or consolidated reports later. You define the scope.",
    analisis:
      "We look at how you quote, how you purchase against budget and how you certify today.",
    ctaTitulo: "Want your projects' real cost in one screen?",
    ctaTexto:
      "Tell us how you work and we'll put together a proposal with the modules your projects need.",
    contactoMensaje:
      "Hi, I run a construction company and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how you run your projects. The first conversation is free.",
  },

  clinicas: {
    nombre: "Clinics",
    h1: "Clinic & Medical Practice Management System",
    intro:
      "Here's a typical system for a clinic with several practitioners: scheduling, electronic medical records, insurance and billing connected in one circuit, from appointment to invoice. It's an example: yours gets defined by your rooms, your agreements and your team.",
    seo: {
      title: "Clinic & Medical Practice Management System",
      description:
        "Custom clinic management system: appointment scheduling, medical records, insurance billing and patient tracking. Built from scratch in Argentina.",
    },
    doloresLabel: "A clinic's day without a system",
    dolores: [
      {
        titulo: "The schedule is a WhatsApp chat",
        texto:
          "Appointments arrive by message and the front desk juggles them by hand. Two practitioners, same time, same patient: conflicts.",
      },
      {
        titulo: "Medical records on paper",
        texto:
          "Charts live in folders. Comparing a patient's progress means finding the folder… if it's where it should be.",
      },
      {
        titulo: "Insurance handled manually",
        texto:
          "Authorizations, billing codes and services get crossed by hand in spreadsheets. Every error is money that arrives late.",
      },
      {
        titulo: "No real utilization data",
        texto:
          "Who saw more patients, which agreement pays better, which practitioner fills the schedule: none of it is measured.",
      },
    ],
    ejemploNombre: "From appointment to invoice",
    ejemploIntro:
      "This is a mid-scope example system for a clinic: the patient books, the practitioner records the visit on the chart, and insurance billing goes out without re-entering anything. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Schedule per practitioner",
        texto:
          "Appointments per practitioner and room with real availability, waitlist and automatic WhatsApp reminders.",
        icono: "calendar",
      },
      {
        titulo: "Electronic medical records",
        texto:
          "Patient chart with progress, diagnoses and indications. Search by name or ID, with role-based access.",
        icono: "clipboard",
      },
      {
        titulo: "Insurance and authorizations",
        texto:
          "Services per insurance, authorizations with expiry and control of what was billed against what was approved.",
        icono: "shield",
      },
      {
        titulo: "Integrated billing",
        texto:
          "The visit generates the insurance or private invoice with billing codes, no double entry.",
        icono: "cash",
      },
      {
        titulo: "Patients and follow-up",
        texto:
          "Appointment history, pending check-ups and a list of patients who stopped coming, so you can reactivate them.",
        icono: "heart",
      },
      {
        titulo: "Management reports",
        texto:
          "Utilization per practitioner, services per insurance, outstanding balances and monthly trends.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Front desk",
        texto: "Books appointments, confirms authorizations and collects copays.",
      },
      {
        rol: "Practitioner",
        texto: "Sees their schedule and records the visit on the chart, in seconds.",
      },
      {
        rol: "Admin",
        texto: "Controls insurance billing, submissions and reports.",
      },
    ],
    flujoIntro: "The full circuit of a visit",
    flujo: [
      "The patient books and the schedule confirms",
      "An automatic reminder arrives the day before",
      "The practitioner records the visit on the chart",
      "The service is marked for insurance billing",
      "The invoice goes out with no re-entry",
      "The utilization report updates itself",
    ],
    adaptacionIntro:
      "Every clinic practices differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You have more than one location",
        entonces:
          "Schedule and patients shared across locations, with billing and reports per site.",
      },
      {
        si: "You serve corporate agreements",
        entonces:
          "Billing per agreement with its own rates and quota control.",
      },
      {
        si: "You do procedures or lab work",
        entonces:
          "We add procedure orders, results attached to the chart and supply control.",
      },
      {
        si: "You want patients to self-book",
        entonces:
          "Online scheduling with each practitioner's available slots and automatic confirmation.",
      },
    ],
    arranque:
      "You can start with scheduling and medical records, and add insurance or reports in a second stage. You define the scope.",
    analisis:
      "We look at how you schedule today, how the visit is recorded and how each insurance gets billed.",
    ctaTitulo: "Want to organize your clinic's appointments, charts and billing?",
    ctaTexto:
      "Tell us how your clinic works and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I run a clinic or practice and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how your clinic works. The first conversation is free.",
  },

  dentistas: {
    nombre: "Dental",
    h1: "Dental Practice Management Software",
    intro:
      "Here's a typical system for a dental practice: scheduling with reminders, a digital odontogram, treatment plans with installments and insurance billing, connected in one circuit. It's an example: yours gets defined by your chairs, your treatments and your patients.",
    seo: {
      title: "Dental Practice Management Software",
      description:
        "Custom dental practice software: appointment scheduling, digital odontogram, treatment plans with installments, patients and billing. Built from scratch in Argentina.",
    },
    doloresLabel: "A dental practice's day without a system",
    dolores: [
      {
        titulo: "Appointments that fall through",
        texto:
          "The patient books and doesn't show. Without reminders or confirmation, the schedule fills with gaps nobody refills.",
      },
      {
        titulo: "The treatment lives on paper",
        texto:
          "The odontogram is hand-drawn at every visit and the plan stays in a drawer chart. Nobody knows which tooth was treated or what's left.",
      },
      {
        titulo: "Installments by hand",
        texto:
          "Plans get paid in parts and payment tracking lives in someone's head or a notebook. Over- and under-charging happens often.",
      },
      {
        titulo: "Insurance only at the end",
        texto:
          "Authorizations and forms get assembled after the fact, and every error delays payment another month.",
      },
    ],
    ejemploNombre: "From appointment to treatment plan",
    ejemploIntro:
      "This is a mid-scope example system for a dental practice: the patient books, the dentist records on the odontogram, the plan is paid in installments and insurance is billed with no double entry. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Schedule per practitioner",
        texto:
          "Appointments per chair and practitioner, with automatic WhatsApp reminders and a waitlist to refill cancellations.",
        icono: "calendar",
      },
      {
        titulo: "Digital odontogram",
        texto:
          "Each tooth with its status and history: veneers, root canals, implants. Marked by tapping the screen, not by hand.",
        icono: "activity",
      },
      {
        titulo: "Treatment plans and installments",
        texto:
          "Plans built in stages with total price and installments. The system tracks what's collected, what's pending and alerts on every due date.",
        icono: "file",
      },
      {
        titulo: "Insurance and authorizations",
        texto:
          "Services per insurance with rates and authorizations with expiry, connected to appointments.",
        icono: "shield",
      },
      {
        titulo: "Integrated billing",
        texto:
          "The completed procedure generates the invoice against the plan or the insurance, no double data entry.",
        icono: "cash",
      },
      {
        titulo: "Patient history",
        texto:
          "X-rays and photos attached to the chart, with everything done per date and per tooth.",
        icono: "folder",
      },
    ],
    roles: [
      {
        rol: "Front desk",
        texto: "Books, confirms appointments, collects installments and tracks each patient's plan.",
      },
      {
        rol: "Dentist",
        texto: "Records on the odontogram and builds the treatment plan from the chair.",
      },
      {
        rol: "Admin",
        texto: "Controls insurance, authorizations and billing.",
      },
    ],
    flujoIntro: "The circuit of a new patient",
    flujo: [
      "The patient books and gets the first open slot",
      "An automatic reminder arrives the day before",
      "The dentist records the diagnosis on the odontogram",
      "The treatment plan is built with installments",
      "Each visit marks what was done and what was paid",
      "Insurance is billed with no double entry",
    ],
    adaptacionIntro:
      "Every dental practice works differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You have several practitioners or chairs",
        entonces:
          "Schedule and odontogram per practitioner and chair, with their own time slots.",
      },
      {
        si: "You do orthodontics or long treatments",
        entonces:
          "Month-long treatment tracking: stages, partial payments and appliance control.",
      },
      {
        si: "You want patients to self-book",
        entonces:
          "Online scheduling with available slots and automatic confirmation.",
      },
      {
        si: "You see private and insurance patients together",
        entonces:
          "Insurance rates and private price list on the same chart.",
      },
    ],
    arranque:
      "You can start with scheduling and patient records, and add the odontogram or installments in a second stage. You define the scope.",
    analisis:
      "We look at how you schedule today, how you record treatments and how you collect installments.",
    ctaTitulo: "Want your schedule and treatments in one place?",
    ctaTexto:
      "Tell us how your dental practice works and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I run a dental practice and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how your practice works. The first conversation is free.",
  },

  veterinarias: {
    nombre: "Veterinary",
    h1: "Veterinary Practice Management Software",
    intro:
      "Here's a typical system for a veterinary clinic with exam room and product sales: appointments, medical history per pet, vaccine reminders and medication stock connected to every visit. It's an example: yours gets defined by your team, your patients and your front counter.",
    seo: {
      title: "Veterinary Practice Management Software",
      description:
        "Custom veterinary management software: appointments, pet medical records, vaccine reminders, medication inventory and billing. Built from scratch in Argentina.",
    },
    doloresLabel: "A veterinary clinic's day without a system",
    dolores: [
      {
        titulo: "The history lives in folders",
        texto:
          "Every pet has a paper chart. To know which vaccine is missing you have to find the folder and decipher a doctor's handwriting.",
      },
      {
        titulo: "Boosters get forgotten",
        texto:
          "The owner remembers the vaccine once it's overdue. Nobody warned them: there's no way to track each patient.",
      },
      {
        titulo: "Medications without control",
        texto:
          "Stock gets deducted late, expires without warning, and when a drug is needed for an emergency it's already gone.",
      },
      {
        titulo: "The visit and the sale are separate",
        texto:
          "The consult gets charged here, the flea treatment there, and closing the day is a puzzle you have to rebuild.",
      },
    ],
    ejemploNombre: "From the consult to the sale",
    ejemploIntro:
      "This is a mid-scope example system for a veterinary clinic: the pet has its history, the visit generates the next vaccine reminder, and medication sales deduct stock automatically. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Appointments and consults",
        texto:
          "Schedule per practitioner and visit type, with WhatsApp reminders to the owner and history of every visit.",
        icono: "calendar",
      },
      {
        titulo: "Medical history per pet",
        texto:
          "Patient chart with owner, species, weight and progress: vaccines, deworming, surgeries, allergies. Searchable by pet or by owner.",
        icono: "paw",
      },
      {
        titulo: "Vaccines and reminders",
        texto:
          "Vaccine calendar per pet with automatic alerts to the owner when a booster or check-up approaches.",
        icono: "bell",
      },
      {
        titulo: "Medication stock",
        texto:
          "Inventory with lot and expiry, minimum-stock alerts and automatic deduction of what each visit used.",
        icono: "box",
      },
      {
        titulo: "Integrated point of sale",
        texto:
          "The consult and the products get charged in the same transaction, with connected electronic invoicing.",
        icono: "cash",
      },
      {
        titulo: "Reports",
        texto:
          "Returning patients, best-selling products and revenue per practitioner and visit type.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Front desk",
        texto: "Books appointments, sends booster reminders and charges consult plus products.",
      },
      {
        rol: "Veterinarian",
        texto: "Records progress on the pet's chart and marks applied vaccines.",
      },
      {
        rol: "Owner",
        texto: "Controls stock, expiry dates and the month's numbers.",
      },
    ],
    flujoIntro: "A visit to the exam room, end to end",
    flujo: [
      "The owner books and the schedule confirms",
      "The veterinarian opens the pet's chart",
      "Records the consult and applies the vaccine",
      "The system schedules the next booster",
      "The medication used deducts stock",
      "Consult and products charge together and invoice themselves",
    ],
    adaptacionIntro:
      "Every veterinary clinic works differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You offer grooming",
        entonces:
          "We add grooming appointments with their own schedule, per-pet status and a \"ready for pickup\" notice.",
      },
      {
        si: "You hospitalize or do surgery",
        entonces:
          "Tracking of hospitalized patients with daily progress, timed medication and medical notes.",
      },
      {
        si: "You do house calls or farm visits",
        entonces:
          "Mobile schedule with zones and charts available offline.",
      },
      {
        si: "You sell recurring food or subscriptions",
        entonces:
          "Client profiles with recurring purchases and restocking alerts.",
      },
    ],
    arranque:
      "You can start with charts and appointments, and add stock or the point of sale in a second stage. You define the scope.",
    analisis:
      "We look at how you schedule today, how you keep each pet's history and how you charge.",
    ctaTitulo: "Want every pet's history one click away?",
    ctaTexto:
      "Tell us how your clinic works and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I run a veterinary clinic and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how your clinic works. The first conversation is free.",
  },

  nutricionistas: {
    nombre: "Nutritionists",
    h1: "Nutritionist Practice Management Software",
    intro:
      "Here's a typical system for a nutrition practice: scheduling with reminders, body-measurement records, versioned meal plans and between-visit follow-up, all in one place. It's an example: yours gets defined by the way you accompany patients.",
    seo: {
      title: "Nutritionist Practice Management Software",
      description:
        "Custom nutritionist software: appointments, body measurements, versioned meal plans and patient follow-up. Built from scratch in Argentina.",
    },
    doloresLabel: "A nutrition practice's day without a system",
    dolores: [
      {
        titulo: "Follow-up is a notebook",
        texto:
          "Weight and measurements get jotted anywhere. Seeing a patient's progress means rebuilding history by hand.",
      },
      {
        titulo: "Plans go out over WhatsApp",
        texto:
          "Loose PDFs over chat, mixed versions and zero control over which plan each patient received.",
      },
      {
        titulo: "No follow-up between visits",
        texto:
          "Between appointments the patient vanishes. There's no meal log and no way to support them remotely.",
      },
      {
        titulo: "A schedule full of gaps",
        texto:
          "Without reminders or confirmation, no-shows eat the week's productive hours.",
      },
    ],
    ejemploNombre: "From first visit to progress",
    ejemploIntro:
      "This is a mid-scope example system for a nutrition practice: the chart holds measurements, plans are versioned and between-visit follow-up is recorded in the same place. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Schedule with reminders",
        texto:
          "Appointments with confirmation and automatic reminders, waitlist and returning patients.",
        icono: "calendar",
      },
      {
        titulo: "Body measurement records",
        texto:
          "Weight, circumferences and body composition per visit, with automatic progress curves.",
        icono: "ruler",
      },
      {
        titulo: "Meal plans",
        texto:
          "Plans created and versioned per patient: they always see the latest one from a link, no loose PDFs over chat.",
        icono: "apple",
      },
      {
        titulo: "Between-visit follow-up",
        texto:
          "Patient meal logs and professional notes between appointments: the accompaniment gets documented.",
        icono: "message",
      },
      {
        titulo: "Goals and metrics",
        texto:
          "Goals per patient with visible progress: the patient sees their advancement and adherence to the plan.",
        icono: "trending",
      },
      {
        titulo: "Full history",
        texto:
          "Everything discussed and prescribed by date, to always pick up where you left off.",
        icono: "folder",
      },
    ],
    roles: [
      {
        rol: "Nutritionist",
        texto: "Sees their schedule, updates charts and plans, and does the follow-up.",
      },
      {
        rol: "Patient",
        texto: "Checks their plan and logs meals from the phone (optional).",
      },
      {
        rol: "Admin",
        texto: "Appointments, payments and no-shows in one place.",
      },
    ],
    flujoIntro: "A patient's circuit",
    flujo: [
      "First visit: measurements and eating history are logged",
      "The first versioned plan is created",
      "The patient logs meals between visits",
      "At the next visit the curves are compared",
      "The plan is adjusted and versioned again",
      "The history stays complete to pick up anytime",
    ],
    adaptacionIntro:
      "Every professional accompanies differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You see patients online",
        entonces:
          "Video-call consults with the same chart and plan, and online session payment.",
      },
      {
        si: "You work with athletes",
        entonces:
          "We add season periods, training loads and sport-specific goals.",
      },
      {
        si: "You see families or groups",
        entonces:
          "Linked charts with coordinated plans and schedules.",
      },
      {
        si: "You want the patient to see everything from the phone",
        entonces: "Patient portal with plan, progress and messages.",
      },
    ],
    arranque:
      "You can start with scheduling and charts, and add follow-up or the patient portal later. You define the scope.",
    analisis:
      "We look at how you keep charts today, how you build plans and how you follow up with patients.",
    ctaTitulo: "Want your patients and their progress in one place?",
    ctaTexto:
      "Tell us how you work and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I'm a nutritionist and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how you accompany patients. The first conversation is free.",
  },

  gimnasios: {
    nombre: "Gyms",
    h1: "Gym Management Software",
    intro:
      "Here's a typical system for a gym with members and classes: memberships, QR access control, payment collection with overdue tracking and class bookings connected in one flow. It's an example: yours gets defined by your facility, your plans and your team.",
    seo: {
      title: "Gym Management Software",
      description:
        "Custom gym management software: members, memberships, QR access control, payments, classes and retention reports. Built from scratch in Argentina.",
    },
    doloresLabel: "A gym's day without a system",
    dolores: [
      {
        titulo: "You don't know who's behind on payments",
        texto:
          "The dues spreadsheet is always outdated. The member who owes three months walks in anyway and nobody notices.",
      },
      {
        titulo: "Entry is eyeballed",
        texto:
          "Card, memory or a sheet next to the door: by noon nobody knows who came in and who didn't.",
      },
      {
        titulo: "Classes fill up badly",
        texto:
          "Spinning bookings arrive over WhatsApp and there's always one person too many or one missing in the room.",
      },
      {
        titulo: "Cancellations go unseen",
        texto:
          "A member stops coming and nobody notices until the payment doesn't arrive. By then they're long gone.",
      },
    ],
    ejemploNombre: "From check-in to membership fee",
    ejemploIntro:
      "This is a mid-scope example system for a gym: the member enters with a QR code, the system instantly verifies they're current, and the fee gets charged and recorded automatically. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Members and plans",
        texto:
          "Member profile with their plan (monthly, quarterly, per class), enrollment, cancellation and account status.",
        icono: "users",
      },
      {
        titulo: "Access control",
        texto:
          "Members enter with QR or fingerprint and the system instantly verifies their standing. No door duty.",
        icono: "qr",
      },
      {
        titulo: "Payments and arrears",
        texto:
          "Charging via auto-debit, transfer or payment link. Panel of current, upcoming and overdue members with automatic notices.",
        icono: "wallet",
      },
      {
        titulo: "Classes and bookings",
        texto:
          "Class schedule with real capacity: members book from their phone and the spot is released if they don't show.",
        icono: "dumbbell",
      },
      {
        titulo: "Instructors and shifts",
        texto:
          "Each instructor's schedule, classes taught and pay per class or per hour.",
        icono: "clock",
      },
      {
        titulo: "Retention reports",
        texto:
          "Attendance, fees collected, cancellations and members at risk of leaving, month by month.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Front desk",
        texto: "Enrolls members, collects payments and tracks arrears.",
      },
      {
        rol: "Member",
        texto: "Books classes and pays their fee from the phone.",
      },
      {
        rol: "Owner",
        texto: "Sees attendance, collections and retention in one screen.",
      },
    ],
    flujoIntro: "A day at the gym with the system",
    flujo: [
      "The member arrives and enters with their QR",
      "Access instantly verifies their standing",
      "When the fee is due, the reminder goes out by itself",
      "They book class from their phone with a real spot",
      "The instructor marks attendance",
      "The monthly report builds itself: collections, attendance, cancellations",
    ],
    adaptacionIntro:
      "Every gym works differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You have more than one location",
        entonces:
          "Multi-location memberships with access and collections broken down per site.",
      },
      {
        si: "You sell supplements or apparel",
        entonces:
          "Point of sale with stock, connected to the member's account.",
      },
      {
        si: "You offer personal training",
        entonces:
          "Per-member routines with progress tracking and trainer appointments.",
      },
      {
        si: "You want a member app",
        entonces:
          "App with bookings, payments, routines and notifications.",
      },
    ],
    arranque:
      "You can start with members and collections, and add access control or bookings in a second stage. You define the scope.",
    analisis:
      "We look at how you control entry today, how you collect fees and how you manage classes.",
    ctaTitulo: "Want to know who owes and who trains, in one screen?",
    ctaTexto:
      "Tell us how your gym works and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I run a gym and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how your gym works. The first conversation is free.",
  },

  talleres: {
    nombre: "Auto Repair",
    h1: "Auto Repair Shop Management Software",
    intro:
      "Here's a typical system for an auto repair shop: work orders by license plate, quotes approved by the customer over WhatsApp, parts charged to the work order and a status the customer can check in real time. It's an example: yours gets defined by your shop, your jobs and your team.",
    seo: {
      title: "Auto Repair Shop Management Software",
      description:
        "Custom auto repair management software: work orders by license plate, customer-approved quotes, parts, vehicle history and billing. Built from scratch in Argentina.",
    },
    doloresLabel: "An auto repair shop's day without a system",
    dolores: [
      {
        titulo: "The work order is a paper slip",
        texto:
          "The order is written on a sheet that gets lost among the others. Nobody knows what state each car is in.",
      },
      {
        titulo: "Quotes get approved verbally",
        texto:
          "\"Go ahead\" over WhatsApp, with no record. Later comes the argument about what was promised and what wasn't.",
      },
      {
        titulo: "Parts from memory",
        texto:
          "The mechanic orders the part, it arrives and nobody charges it to the work order. The job's margin evaporates unnoticed.",
      },
      {
        titulo: "The customer calls every two hours",
        texto:
          "\"Is it ready?\" is the question of the day, because there's no way for them to see their car's status without calling you.",
      },
    ],
    ejemploNombre: "From work order to invoice",
    ejemploIntro:
      "This is a mid-scope example system for an auto repair shop: the car comes in by plate, gets quoted, the customer approves with one tap on WhatsApp, the mechanic works against the work order and closing invoices itself. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Work orders by license plate",
        texto:
          "Each car comes in with plate, customer, diagnosis and tasks. Status updates live: waiting, in repair, done.",
        icono: "wrench",
      },
      {
        titulo: "Quotes with approval",
        texto:
          "The quote is built from the work order and sent over WhatsApp with a link: the customer approves with one tap, and it's on record.",
        icono: "file",
      },
      {
        titulo: "Parts and stock",
        texto:
          "Every part used is charged to the work order and deducts stock. Minimum alerts and supplier orders.",
        icono: "box",
      },
      {
        titulo: "Vehicle history",
        texto:
          "Everything done to each car by plate: the next visit already knows what was done and when.",
        icono: "car",
      },
      {
        titulo: "Customer-visible status",
        texto:
          "The customer follows their car's progress from a link, no calls: what's being done and what's left.",
        icono: "phone",
      },
      {
        titulo: "Integrated billing",
        texto:
          "Closing the work order builds the invoice with actual tasks and parts, no double entry.",
        icono: "cash",
      },
    ],
    roles: [
      {
        rol: "Front counter",
        texto: "Opens the work order, sends quotes and coordinates pickup.",
      },
      {
        rol: "Mechanic",
        texto: "Works against the work order, marks tasks and requests parts.",
      },
      {
        rol: "Owner",
        texto:
          "Sees each car's status, pending invoices and the margin per job.",
      },
    ],
    flujoIntro: "A job, end to end",
    flujo: [
      "The car comes in and the work order opens by plate",
      "The quote is built with tasks and parts",
      "The customer approves with one tap from WhatsApp",
      "Parts get charged to the work order automatically",
      "The mechanic marks each completed task",
      "Closing builds the invoice and the customer picks up",
    ],
    adaptacionIntro:
      "Every shop works differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You service fleets or companies",
        entonces:
          "Corporate accounts with monthly billing and work orders against the agreement.",
      },
      {
        si: "You take trade-ins or resell cars",
        entonces:
          "Unit control with reconditioning cost and resale margin.",
      },
      {
        si: "You have more than one location",
        entonces:
          "Work orders and parts per location with transferable stock.",
      },
      {
        si: "The shop has a specialty",
        entonces:
          "Flows and checklists specific to your specialty: tires, AC, electronics.",
      },
    ],
    arranque:
      "You can start with work orders and quotes, and add stock or customer-visible status later. You define the scope.",
    analisis:
      "We look at how you take the order today, how you quote and how you control parts.",
    ctaTitulo: "Want to know the state of every car without asking?",
    ctaTexto:
      "Tell us how your shop works and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I run an auto repair shop and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how your shop works. The first conversation is free.",
  },

  ferreterias: {
    nombre: "Hardware Stores",
    h1: "Hardware Store Management Software",
    intro:
      "Here's a typical system for a hardware store with counter and warehouse: barcode point of sale, real-time stock, customer accounts and supplier restocking connected. It's an example: yours gets defined by your catalog, your counter and your people.",
    seo: {
      title: "Hardware Store Management Software",
      description:
        "Custom hardware store management software: barcode point of sale, real-time inventory, customer accounts, suppliers and restocking. Built from scratch in Argentina.",
    },
    doloresLabel: "A hardware store's day without a system",
    dolores: [
      {
        titulo: "Stock gets counted once a year",
        texto:
          "The gap between what's missing and what's left over stays open until inventory day… if it ever happens.",
      },
      {
        titulo: "Prices get looked up by hand",
        texto:
          "The clerk checks a spreadsheet or asks a colleague. Every sale takes longer and every pricing mistake costs money.",
      },
      {
        titulo: "The house-account notebook",
        texto:
          "Credit customers live in a notebook or the owner's head. Collecting late or double-charging happens all the time.",
      },
      {
        titulo: "Restocking arrives late",
        texto:
          "You find out an item is missing when the customer asks for it and it's not there. The supplier order always goes out late.",
      },
    ],
    ejemploNombre: "From the scanner to the supplier",
    ejemploIntro:
      "This is a mid-scope example system for a hardware store: scan, invoice, deduct stock, and when an item hits its minimum the system suggests the purchase to the supplier that performs best. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Barcode point of sale",
        texto:
          "Fast sales by barcode: scan, invoice and deduct stock in the same operation.",
        icono: "barcode",
      },
      {
        titulo: "Real-time stock",
        texto:
          "Inventory per item with minimum alerts and adjustments for breakage or shrinkage.",
        icono: "box",
      },
      {
        titulo: "Customer accounts",
        texto:
          "Client profiles with limit, balance and account statement. Registered collections and due-date notices.",
        icono: "wallet",
      },
      {
        titulo: "Purchases and suppliers",
        texto:
          "Purchase orders per supplier, receiving against order and invoice control.",
        icono: "truck",
      },
      {
        titulo: "Suggested restocking",
        texto:
          "When an item hits its minimum, the system builds the suggested order with the usual supplier and rotation history.",
        icono: "repeat",
      },
      {
        titulo: "Rotation reports",
        texto:
          "What sells most, what doesn't move, margin by family and by supplier.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Counter clerk",
        texto: "Scans, charges and invoices without checking spreadsheets.",
      },
      {
        rol: "Warehouse / purchasing",
        texto: "Receives goods, controls minimums and builds orders.",
      },
      {
        rol: "Owner",
        texto: "Sees rotation, margin and customer accounts in one screen.",
      },
    ],
    flujoIntro: "A sale and its complete chain",
    flujo: [
      "The customer picks and the clerk scans",
      "The electronic invoice goes out by itself",
      "Stock is deducted instantly",
      "At the minimum, the system warns",
      "The suggested purchase order goes to the supplier",
      "Receiving updates stock again",
    ],
    adaptacionIntro:
      "Every hardware store sells differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You have more than one location",
        entonces:
          "Stock and sales per location with transfers between stores.",
      },
      {
        si: "You sell wholesale and retail",
        entonces:
          "Price lists per customer type and case-pack minimums.",
      },
      {
        si: "You take orders over WhatsApp",
        entonces:
          "The order comes in as a reservation and invoices when dispatched.",
      },
      {
        si: "You sell by measure (cuts, cable, pipe)",
        entonces:
          "Fractional sales with price per meter or per kilo.",
      },
    ],
    arranque:
      "You can start with point of sale and stock, and add customer accounts or restocking when you need them. You define the scope.",
    analisis:
      "We look at how you sell today, how you count stock and how you handle customer accounts.",
    ctaTitulo: "Want your real stock without counting it again?",
    ctaTexto:
      "Tell us how your store works and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I run a hardware store and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how your store works. The first conversation is free.",
  },

  inmobiliarias: {
    nombre: "Real Estate",
    h1: "Real Estate Management Software",
    intro:
      "Here's a typical system for a real estate agency with rentals and sales: a property portfolio with status, contracts with expiry dates, rent collection and commissions, connected in one flow. It's an example: yours gets defined by your portfolio and your team.",
    seo: {
      title: "Real Estate Management Software",
      description:
        "Custom real estate management software: property portfolio, contracts and expiry dates, rent collection, commissions and leads. Built from scratch in Argentina, no generic licenses.",
    },
    doloresLabel: "A real estate agency's day without a system",
    dolores: [
      {
        titulo: "The portfolio lives in folders",
        texto:
          "Properties are phone photos and spreadsheets: knowing what's available, rented or in progress is archaeological work.",
      },
      {
        titulo: "Expiry dates blow up",
        texto:
          "Contracts, guarantees and adjustments expire without warning. You find out when the tenant mentions it… or when it's too late.",
      },
      {
        titulo: "Collections are a scroll",
        texto:
          "Who paid, who owes and who's late: that map only exists in one person's head. If they're out, everything stops.",
      },
      {
        titulo: "Leads go cold",
        texto:
          "Inquiries arrive from several channels and nobody follows up. The buyer who was nearly yours cools off and goes elsewhere.",
      },
    ],
    ejemploNombre: "From the property to the collection",
    ejemploIntro:
      "This is a mid-scope example system for a real estate agency: the property with its status, the contract with its expiry dates, the rent collection and the commission, in one flow. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Property portfolio",
        texto:
          "Each property with its status (available, rented, for sale, reserved), owner, photos, price and responsible agent.",
        icono: "house",
      },
      {
        titulo: "Leads and matches",
        texto:
          "Lead records with what they're looking for and budget. The system matches each new property with fitting leads.",
        icono: "search",
      },
      {
        titulo: "Contracts and expiry dates",
        texto:
          "Rental contracts with date, adjustment, guarantees and alerts ahead of every expiry.",
        icono: "file",
      },
      {
        titulo: "Rent collection",
        texto:
          "Monthly statement per property: who paid, who owes, utilities and the agency's commission, itemized.",
        icono: "wallet",
      },
      {
        titulo: "Commissions",
        texto:
          "Fees per closed deal with status and settlement per agent.",
        icono: "badge",
      },
      {
        titulo: "Reports",
        texto:
          "Active portfolio, delinquency, collected commissions and each agent's performance.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Agent",
        texto:
          "Enters properties and leads, and follows up on every deal.",
      },
      {
        rol: "Admin",
        texto: "Contracts, collections, statements and commissions.",
      },
      {
        rol: "Owner",
        texto: "Sees the full portfolio, delinquency and the month's numbers.",
      },
    ],
    flujoIntro: "A rented property, end to end",
    flujo: [
      "The property enters the portfolio with its status",
      "The match feature flags fitting leads",
      "The contract is signed with expiry dates loaded",
      "Each month gets settled: rent, utilities, commission",
      "The payment is recorded per property",
      "The contract expiry warns ahead of time",
    ],
    adaptacionIntro:
      "Every agency administers differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You manage HOAs besides rentals",
        entonces:
          "We add per-unit dues, building funds and HOA suppliers.",
      },
      {
        si: "You list on portals",
        entonces:
          "Sync between your portfolio and the portals you already use.",
      },
      {
        si: "You work with several agents and different commissions",
        entonces:
          "Commissions per agent with rules by deal type.",
      },
      {
        si: "You have several branches",
        entonces:
          "Shared portfolio with deals tracked per branch.",
      },
    ],
    arranque:
      "You can start with portfolio and contracts, and add collections or commissions in a second stage. You define the scope.",
    analisis:
      "We look at how you track the portfolio today, contracts and each month's collections.",
    ctaTitulo: "Want your whole portfolio and collections in one place?",
    ctaTexto:
      "Tell us how your agency works and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I run a real estate agency and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how you manage your portfolio. The first conversation is free.",
  },

  concesionarias: {
    nombre: "Car Dealerships",
    h1: "Car Dealership Management Software",
    intro:
      "Here's a typical system for a car dealership: unit stock with status, a sales pipeline per salesperson, test drives and transfer paperwork connected. It's an example: yours gets defined by your operation and your sales team.",
    seo: {
      title: "Car Dealership Management Software",
      description:
        "Custom car dealership management software: unit stock, sales pipeline, test drives, reservations, transfer paperwork and commissions. Built from scratch in Argentina.",
    },
    doloresLabel: "A dealership's day without a system",
    dolores: [
      {
        titulo: "Unit stock is a spreadsheet",
        texto:
          "Which new car is still available, what trade-in came in and what's reserved: all in files nobody updates on time.",
      },
      {
        titulo: "The pipeline lives in the salesperson's notebook",
        texto:
          "Who inquired, who test drove and who's about to close: if the salesperson is out one day, that information doesn't exist.",
      },
      {
        titulo: "Paperwork by hand",
        texto:
          "Transfers, registration and forms tracked over WhatsApp and folders. Every procedure is a mystery until it appears.",
      },
      {
        titulo: "Nobody knows which salesperson performs",
        texto:
          "Without per-salesperson metrics or a real funnel, the sales team runs on gut feel.",
      },
    ],
    ejemploNombre: "From the unit to the transfer",
    ejemploIntro:
      "This is a mid-scope example system for a dealership: the unit enters stock, the lead moves through the pipeline, test drives, reserves with a deposit and closes, and the paperwork stays tracked through the transfer. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Unit stock",
        texto:
          "Each unit with its status: available, reserved, sold, in process. New and used, with history per vehicle.",
        icono: "car",
      },
      {
        titulo: "Sales pipeline",
        texto:
          "Each lead in its stage: inquiry, test drive, negotiation, closing. Nothing gets lost if a salesperson is out.",
        icono: "trending",
      },
      {
        titulo: "Test drives",
        texto:
          "Test-drive scheduling with unit, salesperson and the lead's recorded feedback.",
        icono: "key",
      },
      {
        titulo: "Reservations and deposits",
        texto:
          "Unit reservation with deposit on record, expiry and automatic release if the deal falls through.",
        icono: "wallet",
      },
      {
        titulo: "Paperwork and transfers",
        texto:
          "Procedure tracking: registration, transfer and forms, with status and responsible person.",
        icono: "file",
      },
      {
        titulo: "Commissions and metrics",
        texto:
          "Closings per salesperson, average time to sale and the month's funnel.",
        icono: "chart",
      },
    ],
    roles: [
      {
        rol: "Salesperson",
        texto: "Enters leads, schedules test drives and follows their pipeline.",
      },
      {
        rol: "Sales manager",
        texto: "Sees the full funnel, assigns and controls reservations.",
      },
      {
        rol: "Admin",
        texto: "Invoicing, paperwork and commissions for every deal.",
      },
    ],
    flujoIntro: "A sale, from inquiry to transfer",
    flujo: [
      "The unit enters stock with its status",
      "The lead arrives and enters the pipeline",
      "The test drive is scheduled and recorded",
      "The deposit reserves the unit",
      "The sale closes and paperwork begins",
      "The transfer stays tracked to the end",
    ],
    adaptacionIntro:
      "Every dealership sells differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You take trade-ins as part of payment",
        entonces:
          "Trade-in appraisal with reconditioning cost and resale margin.",
      },
      {
        si: "You offer financing or payment plans",
        entonces:
          "Plan and installment simulation with approval and per-deal tracking.",
      },
      {
        si: "You run a service shop",
        entonces:
          "We add work orders and service per customer with the unit's history.",
      },
      {
        si: "You sell parts and accessories",
        entonces:
          "Point of sale with stock connected to the customer's account.",
      },
    ],
    arranque:
      "You can start with stock and pipeline, and add paperwork or commissions later. You define the scope.",
    analisis:
      "We look at how you track unit stock, how your sales team works and how you follow paperwork.",
    ctaTitulo: "Want your funnel and your stock in one screen?",
    ctaTexto:
      "Tell us how your dealership works and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I run a car dealership and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how your operation works. The first conversation is free.",
  },

  hoteles: {
    nombre: "Hotels",
    h1: "Hotel Management Software",
    intro:
      "Here's a typical system for a hotel: bookings and a room calendar, check-in and check-out, housekeeping and charges posted to the guest's account, connected in one flow. It's an example: yours gets defined by your property and your team.",
    seo: {
      title: "Hotel Management Software",
      description:
        "Custom hotel management software: bookings and availability calendar, check-in and check-out, housekeeping, guest charges and billing. Built from scratch in Argentina.",
    },
    doloresLabel: "A hotel's day without a system",
    dolores: [
      {
        titulo: "Availability is a notebook",
        texto:
          "Bookings arrive via WhatsApp, phone and walk-ins, and the room map lives in a notebook. Overbooking is a matter of luck.",
      },
      {
        titulo: "The eternal check-in",
        texto:
          "Registering guests by hand with documents and forms jams the front desk exactly when everyone arrives together.",
      },
      {
        titulo: "Charges never get posted",
        texto:
          "The minibar and the bar get written down… sometimes. At check-out you have to rebuild the account piece by piece.",
      },
      {
        titulo: "Housekeeping flies blind",
        texto:
          "Housekeeping doesn't know which room frees up or which one is ready until someone comes down to say so.",
      },
    ],
    ejemploNombre: "From booking to check-out",
    ejemploIntro:
      "This is a mid-scope example system for a hotel: the booking enters the calendar, check-in opens the guest's account, charges post themselves and check-out closes everything into one invoice. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Bookings and calendar",
        texto:
          "Room calendar with real availability by date and type. Bookings enter from the web, WhatsApp or the front desk into the same calendar.",
        icono: "calendar",
      },
      {
        titulo: "Check-in and check-out",
        texto:
          "Guest registration with document and tax details in seconds, opening the account for the stay.",
        icono: "key",
      },
      {
        titulo: "Housekeeping",
        texto:
          "The team sees which rooms free up today, which are being cleaned and which are ready, in real time.",
        icono: "bed",
      },
      {
        titulo: "Charges and extras",
        texto:
          "Minibar, bar, laundry: everything posts to the guest's account with one tap, from any area.",
        icono: "cart",
      },
      {
        titulo: "Rates and seasons",
        texto:
          "Rates by room type and season, with promotions and channel-specific pricing.",
        icono: "tag",
      },
      {
        titulo: "Closing invoice",
        texto:
          "Check-out brings stay and charges together into a single invoice, no double entry.",
        icono: "cash",
      },
    ],
    roles: [
      {
        rol: "Front desk",
        texto: "Bookings, check-in and check-out, and the guest's account.",
      },
      {
        rol: "Housekeeping",
        texto: "Sees and updates the status of every room.",
      },
      {
        rol: "Admin",
        texto: "Rates, occupancy, billing and reports.",
      },
    ],
    flujoIntro: "A stay, end to end",
    flujo: [
      "The booking enters the central calendar",
      "Check-in opens the guest's account",
      "Housekeeping sees the room occupied",
      "Charges post to the account",
      "Check-out brings everything into one invoice",
      "The room is flagged for cleaning",
    ],
    adaptacionIntro:
      "Every property hosts differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You receive bookings from OTAs",
        entonces:
          "Availability sync with the channels you already use.",
      },
      {
        si: "You have more than one property",
        entonces:
          "Calendars and reports per property within the same system.",
      },
      {
        si: "You have a restaurant or breakfast",
        entonces:
          "Restaurant charges posted straight to the stay's account.",
      },
      {
        si: "You rent day use besides nights",
        entonces:
          "Rates and availability for short daytime stays, on the same calendar.",
      },
    ],
    arranque:
      "You can start with bookings and check-in/check-out, and add housekeeping or charges later. You define the scope.",
    analisis:
      "We look at how you receive bookings today, how you check guests in and how charges get posted.",
    ctaTitulo: "Want your real occupancy on a calendar?",
    ctaTexto:
      "Tell us how your hotel works and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I run a hotel and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how your property works. The first conversation is free.",
  },

  "estudios-juridicos": {
    nombre: "Law Firms",
    h1: "Law Firm Management Software",
    intro:
      "Here's a typical system for a law firm: case files with parties and entries, procedural deadlines with alerts, a hearing calendar and fees, connected in one place. It's an example: yours gets defined by your practice and your team.",
    seo: {
      title: "Law Firm Management Software",
      description:
        "Custom law firm management software: case files, procedural deadlines with alerts, hearings, fees and legal documents. Built from scratch in Argentina.",
    },
    doloresLabel: "A law firm's day without a system",
    dolores: [
      {
        titulo: "Deadlines get written down wherever",
        texto:
          "Due dates in scattered calendars, margin notes and memory. One missed filing deadline can cost an entire case.",
      },
      {
        titulo: "The case file is a pile",
        texto:
          "Physical folders and unsorted scans: finding the latest entry on a case is archaeological work.",
      },
      {
        titulo: "Fees tracked by hand",
        texto:
          "Who paid an advance, which case is unpaid and what should be settled: nobody knows exactly.",
      },
      {
        titulo: "Every lawyer has their own system",
        texto:
          "Each one keeps their cases their own way. If someone is out, the rest can't cover without starting over.",
      },
    ],
    ejemploNombre: "From the case to the fee",
    ejemploIntro:
      "This is a mid-scope example system for a law firm: the case file with its parties and entries, deadlines calculated and alerted, hearings on the calendar and fees per case. Use it as a starting point to think about yours.",
    modulos: [
      {
        titulo: "Case files",
        texto:
          "Each case with its caption, court, judge, parties and status, and all its entries sorted by date.",
        icono: "folder",
      },
      {
        titulo: "Procedural deadlines with alerts",
        texto:
          "The system computes deadlines with the rules you define (business days, calendar days) and alerts as far ahead as you configure.",
        icono: "timer",
      },
      {
        titulo: "Clients and opposing parties",
        texto:
          "Client profile with their cases and the opposing party always identified on each file.",
        icono: "users",
      },
      {
        titulo: "Hearing calendar",
        texto:
          "Hearings, deadlines and meetings per lawyer, with alerts and a firm-wide view.",
        icono: "calendar",
      },
      {
        titulo: "Fees and advances",
        texto:
          "Fees per case, registered advances and settlements, with payment status.",
        icono: "wallet",
      },
      {
        titulo: "Documents and templates",
        texto:
          "Briefs and documents with reusable templates, attached to each case.",
        icono: "file",
      },
    ],
    roles: [
      {
        rol: "Lawyer",
        texto: "Sees their cases, deadlines and hearings, and logs entries.",
      },
      {
        rol: "Admin",
        texto: "Clients, fees, advances and billing.",
      },
      {
        rol: "Partner / director",
        texto: "The firm's full activity in one screen.",
      },
    ],
    flujoIntro: "A case, from intake to closing",
    flujo: [
      "The case comes in with caption, parties and court",
      "Deadlines are computed and alerted",
      "Every entry is recorded on the file",
      "Hearings enter the firm's calendar",
      "The fee is quoted and payments are tracked",
      "Closing archives the case, still searchable",
    ],
    adaptacionIntro:
      "Every firm practices differently. These are the variations that come up most often when we define the system together:",
    variantes: [
      {
        si: "You work with electronic notifications",
        entonces:
          "Integration with the court's notification system to pull notices straight into the case.",
      },
      {
        si: "The client wants to follow their case",
        entonces:
          "Client portal with case status and next steps.",
      },
      {
        si: "The firm distributes work",
        entonces:
          "Assignment per lawyer with workload and deadline control per person.",
      },
      {
        si: "You handle cases across several courts",
        entonces:
          "Deadline rules per court, each configured separately.",
      },
    ],
    arranque:
      "You can start with case files and deadlines, and add fees or the client portal later. You define the scope.",
    analisis:
      "We look at how you keep case files today, how you control deadlines and how you settle fees.",
    ctaTitulo: "Want your cases and deadlines under control?",
    ctaTexto:
      "Tell us how your firm works and we'll put together a proposal with the modules you need.",
    contactoMensaje:
      "Hi, I run a law firm and I'm interested in a custom management system.",
    disclaimer:
      "* This example is a starting point, not a closed package: your system is defined with you, based on how your firm practices. The first conversation is free.",
  },
};
