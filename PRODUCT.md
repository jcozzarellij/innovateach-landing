# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui, static SPA (all content hardcoded). Deployed as static files (`dist/`) on the client's own VPS behind nginx with Let's Encrypt HTTPS, uploaded via a `deploy.sh` (rsync). No Docker, no backend, no contact form.

## Users

Workers and professionals in Milagro / Guayas (Ecuador) who want their labor competencies formally certified: welding supervisors, industrial-safety assistants, electrical-risk workers, special-needs educators, training facilitators, accounting assistants. Mostly arriving on a phone, Spanish only. They need to know which schemes exist, what each requires, and the steps to get certified, then contact the OEC.

## Product Purpose

Public website of the Organismo Evaluador de la Conformidad (OEC) of CAPACITACIÓN E INNOVACIONES INNOVATEACH S.A. It orients the public on certification schemes, requirements and the certification process, without exposing confidential or internal information (no question banks, files, grades or internal documents).

## Positioning

INNOVATEACH evaluates labor competencies through theoretical and practical evaluations under its Personnel Certification Management System, with principles of impartiality, confidentiality, objectivity, transparency, equal opportunity and information protection.

## Capabilities and Constraints

- Single page with anchor navigation: Inicio · Nosotros · Esquemas · Proceso de certificación · Contacto.
- Six schemes ("esquemas solicitados"), each with a "Ver requisitos y alcance" detail panel (alcance, prerrequisitos, documentos, tipo de evaluación). Scheme names must later match the recognition document literally.
- Recognition state is a single config flag (`reconocido: false`). While false, copy MUST say "OEC en proceso de reconocimiento" and "esquemas solicitados", and must never claim the OEC is recognized, authorized or enabled to certify. When true: "Organismo Evaluador de la Conformidad reconocido por el Ministerio del Trabajo" plus number, date, validity and verification link.
- 8-step certification process: Solicitud, Revisión documental, Aceptación, Examinación, Revisión de resultados, Decisión, Notificación, Emisión.
- Contact via WhatsApp, mailto, tel and embedded map; no form.

## Institutional Data

- Razón social: CAPACITACIÓN E INNOVACIONES INNOVATEACH S.A.
- RUC: 0993028673001
- Dirección: Av. Jaime Roldós N.° 309 y Trece de Abril, Milagro, Guayas
- Teléfono / WhatsApp: 098 907 8026
- Correo: marlaluzuriaga@hotmail.com
- Horario: lunes a viernes, 08:00 a 17:00

## Brand Commitments

- Existing brand (from the issued certificate): open-book outline logo enclosing the wordmark "Innova" (deep purple) + "teach S.A." (ochre gold), tagline "Capacitación e Innovaciones"; "It" monogram inside a book outline. No vector original exists: redraw faithfully in SVG (horizontal, white mono, monogram/favicon, OG image).
- Brand colors approx.: deep purple #3A2A4D, ochre gold #D4963C, lavender grey #9C95A8, white/ivory.
- Graphic language: organic corner blobs, thin gold curved line, dot halftone patterns, widely tracked uppercase labels. All logos and imagery are generated from this language.

## Evidence on Hand

- Source content: `D:\Descargas\PAGINA WEB INNOVA.docx` (functional spec).
- Brand reference: certificate image (contains a private person's data; never publish it).
- Absent: scheme details (alcance, prerrequisitos, documentos, tipo de evaluación), recognition number/date/validity, photos, testimonials. Show visible "[Por publicar]" markers; never invent requirements, claims or testimonials.

## Product Principles

1. Legal accuracy over persuasion: never overstate recognition status.
2. The process must be understandable by a worker on a phone in one read.
3. Public only: nothing internal or confidential.
4. One data file per concern so the administrator can update copy without touching layout.
