// Botones de compra y cotización. Los enlaces viven solo en tienda-config.js.
(function () {
  var cfg = window.TIENDA_CONFIG || {};
  var productos = cfg.productos || {};

  function limpio(valor) {
    return String(valor || "").replace(/^\s+|\s+$/g, "");
  }

  function esUrl(valor) {
    return /^https?:\/\//i.test(limpio(valor));
  }

  function destino(id) {
    var producto = productos[id] || {};
    var pago = limpio(producto.pago);
    if (esUrl(pago)) return { href: pago, externo: true };

    var mensaje = producto.mensaje || ("Hola, Tapia Computación. Me interesa: " + (producto.nombre || "un producto de la tienda") + ".");
    var whatsapp = limpio(cfg.whatsapp).replace(/\D/g, "");
    if (whatsapp.length >= 10) {
      return { href: "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(mensaje), externo: true };
    }

    var email = limpio(cfg.email);
    if (email.indexOf("@") > 0 && email.indexOf(".") > email.indexOf("@")) {
      var asunto = producto.nombre || "Tienda Tapia Computación";
      return {
        href: "mailto:" + email + "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(mensaje),
        externo: false
      };
    }

    return { href: "#contacto-tienda", externo: false, pendiente: true };
  }

  document.querySelectorAll("[data-producto]").forEach(function (enlace) {
    var id = enlace.getAttribute("data-producto");
    var hacia = destino(id);
    enlace.setAttribute("href", hacia.href);
    if (hacia.externo) {
      enlace.setAttribute("target", "_blank");
      enlace.setAttribute("rel", "noopener");
    } else {
      enlace.removeAttribute("target");
    }
    if (hacia.pendiente) enlace.setAttribute("data-pendiente", "true");
    else enlace.removeAttribute("data-pendiente");
  });

  var estado = document.querySelector("[data-estado-contacto]");
  if (!estado) return;
  var whatsapp = limpio(cfg.whatsapp).replace(/\D/g, "");
  var email = limpio(cfg.email);
  var hayPago = Object.keys(productos).some(function (id) { return esUrl(productos[id] && productos[id].pago); });
  if (hayPago) {
    estado.textContent = "Los productos que ya tienen enlace de pago abren esa página. Los que siguen vacíos abren el contacto de la tienda.";
  } else if (whatsapp.length >= 10) {
    estado.textContent = "Todavía no hay enlaces de pago. Comprar y cotizar abren WhatsApp con el mensaje del producto.";
  } else if (email.indexOf("@") > 0) {
    estado.textContent = "Todavía no hay enlaces de pago ni WhatsApp de la tienda. Comprar y cotizar abren un correo.";
  } else {
    estado.textContent = "El enlace de pago, el WhatsApp y el correo de la tienda siguen vacíos. El botón lo deja en esta nota hasta que se llenen en tienda-config.js. Para escribirnos hoy, use el botón verde: es el WhatsApp que ya publica el sitio.";
  }
})();
