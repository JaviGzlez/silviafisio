# Silvia Navarro · Fisioterapia

Web pública con reserva de citas y panel interno de gestión para el centro de fisioterapia de Silvia Navarro (Jerez).

> **Estado: prototipo.** Todo funciona en el navegador con **datos de ejemplo** guardados en `localStorage`. No hay backend, login real ni envío real de WhatsApp/email. **No usar con datos de pacientes reales** hasta tener la versión con backend.

## Estructura

```
index.html       Web pública + panel (rutas #inicio y #panel)
css/styles.css   Estilos (blanco/negro, acento rojo del sello, logo sepia)
js/app.js        Lógica: reservas, agenda, fichas, lista de espera, mensajes, ajustes, registro
img/logo.svg     Logo (hombre de Vitruvio) / favicon
```

Es HTML/CSS/JS sin dependencias ni build. Fuentes: Inter y Caveat (Google Fonts).

## Probar en local

```bash
npx serve .        # o: python3 -m http.server 8000
```

Abrir `http://localhost:3000` (o el puerto que indique). El panel está en `/#panel`; en el prototipo se entra eligiendo perfil (Silvia o colaborador).
Para volver a los datos de ejemplo: Panel → Ajustes → *Restablecer datos de ejemplo*.

## Desplegar en Vercel

1. Subir el repo a GitHub.
2. Vercel → *Add New Project* → importar el repo → Framework preset **Other**, sin build command, output `.`.
3. Cada push a `main` despliega solo.

## Qué incluye

- **Web pública:** portada, 5 tratamientos con foto, reserva en 3 pasos sin cuenta, lista de espera, contacto.
- **Vinculación de fichas:** misma combinación móvil + fecha de nacimiento ⇒ se añade a la ficha existente; si no, se crea una nueva.
- **Panel – Silvia (admin):** agenda semanal de 2 profesionales, pacientes e historia clínica (notas fechadas + documentos, edad calculada), lista de espera con aviso de huecos, mensajes automáticos (simulados), fotos de la web, vacaciones/festivos, registro de accesos.
- **Panel – colaborador:** solo sus citas y las fichas de sus pacientes; puede añadir notas.

## Pendiente para producción

- Backend y base de datos (propuesta: Next.js + Supabase) con autenticación real, 2FA y permisos por profesional (RLS).
- Almacenamiento de documentos clínicos cifrado, copias de seguridad y registro de accesos en servidor.
- WhatsApp Business Platform (Cloud API): cuenta Meta Business, número dedicado, plantillas de utilidad aprobadas (recordatorio 48 h, aviso de hueco), webhook para el botón "Confirmar cita", tarea programada para los recordatorios.
- Email transaccional (p. ej. Resend) con enlace privado para gestionar la cita.
- Casilla de consentimiento para recibir avisos por WhatsApp; aviso legal, privacidad y RGPD (datos de salud).
- Fotos reales de los tratamientos y del centro (sustituir las ilustraciones).
