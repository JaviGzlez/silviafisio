# Silvia Navarro · Fisioterapia

Web pública con reserva de citas y panel interno de gestión para el centro de fisioterapia de Silvia Navarro (Jerez).

> **Estado: prototipo.** Todo funciona en el navegador con **datos de ejemplo** guardados en `localStorage`. No hay backend, login real, envío real de WhatsApp/email ni conexión real con Google Calendar. **No usar con datos de pacientes reales** hasta tener la versión con backend.

## Estructura

```
index.html       Web pública + panel (el panel está en /#panel)
css/styles.css   Estilos
js/app.js        Lógica: reservas, agenda, horario, fichas, lista de espera, mensajes, Google Calendar
img/logo.svg     Logo / favicon
```

HTML/CSS/JS sin dependencias ni build. Fuentes: Inter y Caveat (Google Fonts).

## Probar en local

```bash
npx serve .        # o: python3 -m http.server 8000
```

## Desplegar en Vercel

Los archivos tienen que estar en la **raíz del repo** (no dentro de una subcarpeta).
Vercel → importar el repo → Framework preset **Other**, sin build command, output vacío.

## Qué incluye

- **Web pública:** portada con foto, tira de tratamientos, tarjetas, reserva en 3 pasos sin cuenta (con consentimiento de WhatsApp), lista de espera, quién soy, contacto, botón flotante de WhatsApp.
- **Panel – Silvia (admin):**
  - Agenda semanal de 2 profesionales (columnas según los días abiertos).
  - **Horario y vacaciones:** duración de cita (15/20/30/45/60 min, por defecto 30), días abiertos y dos tramos por día; vacaciones, festivos y cierres por profesional o de todo el centro. La web pública solo ofrece esos huecos.
  - Pacientes e historia clínica (notas fechadas, documentos, edad calculada).
  - Lista de espera, mensajes automáticos (simulados), **Google Calendar** (conexión simulada + exportación .ics real), fotos de la web, registro de accesos.
- **Panel – colaborador:** solo sus citas y las fichas de sus pacientes.

## Pendiente para producción

- Backend (propuesta: Next.js + Supabase): auth real con 2FA, permisos por profesional (RLS), documentos cifrados, copias y registro de accesos en servidor.
- Google Calendar API (OAuth de la cuenta de Silvia): crear/actualizar/borrar evento al crear/mover/cancelar cita, en un calendario «Citas fisioterapia», sin datos clínicos.
- WhatsApp Business Platform (Cloud API): plantillas de utilidad (recordatorio 48 h, aviso de hueco), webhook del botón "Confirmar cita", tarea programada.
- Email transaccional con enlace privado para gestionar la cita.
- Aviso legal, privacidad y RGPD (datos de salud). Fotos reales.
