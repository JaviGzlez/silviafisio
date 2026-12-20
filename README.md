# Silvia Navarro · Fisioterapia

Web pública con reserva de citas y panel interno de gestión para el centro de fisioterapia de Silvia Navarro (Jerez).

> **Estado: prototipo.** Funciona en el navegador con **datos de ejemplo** en `localStorage`. No hay backend, login real, envío real de email/WhatsApp ni conexión real con Google Calendar. **No usar con datos de pacientes reales** hasta tener la versión con backend.

## Estructura

```
index.html                 Web pública + panel (/#panel)
css/styles.css             Estilos
js/app.js                  Lógica
img/logo-vitruvio.png      Logo (Hombre de Vitruvio, tinta sepia, fondo transparente)
img/logo-vitruvio-1024.png Logo en alta resolución
img/vitruvio.webp          Dibujo completo para la portada (hasta que haya foto)
img/favicon.svg            Favicon (versión simplificada, legible a 16–32 px)
img/apple-touch-icon.png   Icono iPhone/iPad · img/icon-512.png icono grande
```

El dibujo de Leonardo da Vinci (c. 1490) es de dominio público.

## Desplegar en Vercel

Archivos en la **raíz del repo**. Vercel → importar repo → preset **Other**, sin build command.

## Flujo de avisos al paciente

1. Reserva en la web → **email de confirmación** al momento.
2. **2 días antes** → recordatorio por **email** y por **WhatsApp** (si lo ha aceptado en el formulario), con botón para confirmar, cambiar o cancelar.
3. La confirmación del paciente marca la cita como *Confirmada* en la agenda.

En el prototipo, el envío se simula al entrar al panel (pestaña Mensajes).

## Páginas públicas

- Portada (`#inicio`), una página por tratamiento (`#ciatica`, `#lumbalgia`, `#problemas-musculares`, `#lesiones-deportivas`, `#drenaje-linfatico`), blog (`#blog`) y cada artículo (`#<slug-del-artículo>`).
- Reserva con calendario mensual: solo se marcan los días con huecos libres; al tocar un día salen las horas.
- La web es siempre clara (no cambia con el modo oscuro del dispositivo).
- Los textos de los tratamientos son orientativos y deben revisarse con Silvia.

## Panel

- Agenda semanal (2 profesionales), pacientes e historia clínica, lista de espera.
- **Horario y vacaciones:** duración de cita (por defecto 30 min), días y tramos, vacaciones/festivos/cierres.
- **Google Calendar:** conexión simulada + exportación .ics.
- **Blog:** crear, editar, publicar/borrador y borrar artículos con imagen (los 3 últimos salen en la portada y los 2 últimos en el pie).
- Fotos de la web (3 por tratamiento + Silvia + portada), ajustes, registro de accesos. El colaborador solo ve sus citas y pacientes.

## Pendiente para producción

- Next.js + Supabase: auth con 2FA, permisos (RLS), documentos cifrados, copias y registro en servidor.
- Email transaccional (p. ej. Resend) con enlace privado para gestionar la cita.
- WhatsApp Cloud API: plantillas de utilidad (recordatorio), webhook de los botones, tarea programada diaria.
- Google Calendar API (OAuth de Silvia): crear/actualizar/borrar eventos en «Citas fisioterapia».
- Aviso legal, privacidad y RGPD (datos de salud). Fotos reales.
