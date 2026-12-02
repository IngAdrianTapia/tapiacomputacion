/**
 * Tienda Tapia Computación — único lugar de los enlaces de compra y cotización.
 *
 * CÓMO ACTIVAR UN PRODUCTO (un renglón)
 *   En el producto, cambie solo la línea `pago`:
 *     pago: "",
 *   por la URL real de Hotmart, Mercado Pago o Stripe:
 *     pago: "https://pay.hotmart.com/XXXXXXXX",
 *   Guarde y publique. No hay que tocar el HTML.
 *   `pago` vacío hace que el botón abra WhatsApp o, si no hay número, el correo.
 *
 * CONTACTO DE RESPALDO (también vacío a propósito)
 *   TODO whatsapp: solo dígitos, con lada de país. Ejemplo: "528721370047"
 *     El teléfono que ya usa el resto del sitio está en sitio.js (WA_NUM).
 *     Este archivo NO lo copia: péguelo aquí si quiere que la tienda lo use.
 *   TODO email: correo de ventas. Ejemplo: "ventas@tapiacomputacion.com"
 *   Si `pago`, `whatsapp` y `email` siguen vacíos, el botón baja a la nota
 *   #contacto-tienda de la página. El botón verde del sitio sigue usando sitio.js.
 *
 * Una URL solo se usa si empieza por http:// o https://.
 */
window.TIENDA_CONFIG = {
  whatsapp: "", // TODO: número WhatsApp, solo dígitos con lada. Ej. "528721370047"
  email: "", // TODO: correo de la tienda. Ej. "ventas@tapiacomputacion.com"

  productos: {
    kit: {
      nombre: "Kit de Mantenimiento Preventivo de PCs para PyMEs",
      pago: "", // TODO: URL de pago del kit
      mensaje: "Hola, Tapia Computación. Quiero el Kit de Mantenimiento Preventivo de PCs para PyMEs (precio de lanzamiento $299 MXN)."
    },
    docs: {
      nombre: "Paquete de Documentación TI para PyMEs",
      pago: "", // TODO: URL de pago del paquete de documentación
      mensaje: "Hola, Tapia Computación. Quiero el Paquete de Documentación TI para PyMEs (precio de lanzamiento $399 MXN)."
    },
    politicas: {
      nombre: "Políticas de Seguridad Informática para PyMEs Mexicanas",
      pago: "", // TODO: URL de pago de las políticas
      mensaje: "Hola, Tapia Computación. Quiero las Políticas de Seguridad Informática para PyMEs Mexicanas (precio de lanzamiento $349 MXN)."
    },
    bundle: {
      nombre: "Paquete PyME (kit, documentación y políticas)",
      pago: "", // TODO: URL de pago del paquete de los tres
      mensaje: "Hola, Tapia Computación. Quiero el Paquete PyME con los tres productos digitales ($799 MXN)."
    },
    "curso-completo": {
      nombre: "Curso práctico de CONTPAQi, completo",
      pago: "", // TODO: URL de preventa del curso completo
      mensaje: "Hola, Tapia Computación. Quiero apartar en preventa el curso completo de CONTPAQi (lanzamiento $1,190 MXN, IVA incluido)."
    },
    "curso-basico": {
      nombre: "Curso práctico de CONTPAQi, nivel básico",
      pago: "", // TODO: URL de preventa del nivel básico
      mensaje: "Hola, Tapia Computación. Quiero apartar en preventa el nivel básico del curso de CONTPAQi ($790 MXN, IVA incluido)."
    },
    "curso-modulo": {
      nombre: "Curso práctico de CONTPAQi, un módulo",
      pago: "", // TODO: URL de preventa de un módulo suelto
      mensaje: "Hola, Tapia Computación. Quiero apartar en preventa un módulo del curso de CONTPAQi ($390 MXN, IVA incluido). El módulo que me interesa es: "
    },
    "cotizar-general": {
      nombre: "Cotización CONTPAQi",
      pago: "", // TODO: URL de cotización general, si más adelante hay un formulario
      mensaje: "Hola, Tapia Computación. Quiero una cotización de CONTPAQi (licencias, instalación, red o soporte)."
    },
    "cotizar-licencias": {
      nombre: "Cotización de licencias CONTPAQi",
      pago: "", // TODO: URL de cotización de licencias
      mensaje: "Hola, Tapia Computación. Quiero cotizar licencias CONTPAQi (nuevas o renovación). No incluyo precios: díganme qué sistema y cuántos usuarios."
    },
    "cotizar-instalacion": {
      nombre: "Cotización de instalación CONTPAQi",
      pago: "", // TODO: URL de cotización de instalación
      mensaje: "Hola, Tapia Computación. Quiero cotizar la instalación de CONTPAQi."
    },
    "cotizar-red": {
      nombre: "Cotización de CONTPAQi en red",
      pago: "", // TODO: URL de cotización de red
      mensaje: "Hola, Tapia Computación. Quiero cotizar la configuración de CONTPAQi en red."
    },
    "cotizar-pac": {
      nombre: "Ayuda con el cambio de PAC",
      pago: "", // TODO: URL de cotización del cambio de PAC
      mensaje: "Hola, Tapia Computación. Necesito ayuda con el cambio de PAC de CONTPAQi (el PAC revocado deja de timbrar el 17 de diciembre de 2026)."
    },
    "cotizar-timbrado": {
      nombre: "Soporte de timbrado CONTPAQi",
      pago: "", // TODO: URL de cotización de timbrado
      mensaje: "Hola, Tapia Computación. Quiero cotizar soporte de timbrado CONTPAQi."
    },
    "cotizar-soporte": {
      nombre: "Soporte remoto CONTPAQi",
      pago: "", // TODO: URL de cotización de soporte remoto
      mensaje: "Hola, Tapia Computación. Quiero cotizar soporte remoto de CONTPAQi."
    }
  }
};
