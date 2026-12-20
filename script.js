document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const dropdown = document.querySelector(".dropdown");
  const dropdownButton = document.querySelector(".nav-button");

  if (dropdown && dropdownButton) {
    dropdownButton.addEventListener("click", () => {
      const isOpen = dropdown.classList.toggle("open");
      dropdownButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const guidanceButton =
    document.getElementById("show-guidance") ||
    document.querySelector("button[type='button'], button[type='submit'], .cta-button");
  const accountEmail =
    document.getElementById("account-email") ||
    document.querySelector("input[type='email'], input[type='text']");
  const guidance =
    document.getElementById("guidance") ||
    document.querySelector(".guidance, #result, #resultado");

  const BACKEND_URL = "https://backend-codigos-fb.onrender.com";
  let fuenteActiva = null;

  function mostrarMensaje(titulo, texto, codigo = null, loginLink = null) {
    if (!guidance) {
      alert(`${titulo}${codigo ? `: ${codigo}` : ""}${loginLink ? `\n${loginLink}` : ""}\n${texto || ""}`);
      return;
    }

    guidance.hidden = false;
    guidance.style.display = "block";
    guidance.replaceChildren();

    const b = document.createElement("b");
    b.textContent = titulo;
    guidance.appendChild(b);

    if (codigo) {
      const digitos = document.createElement("div");
      digitos.textContent = codigo;
      digitos.style.fontSize = "30px";
      digitos.style.fontWeight = "800";
      digitos.style.letterSpacing = "0.2em";
      digitos.style.margin = "10px 0 6px";
      digitos.style.color = "#ffffff";
      guidance.appendChild(digitos);
    }

    if (loginLink) {
      const link = document.createElement("a");
      link.href = loginLink;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Abrir enlace de ingreso";
      link.style.display = "inline-block";
      link.style.margin = "10px 0 6px";
      link.style.padding = "10px 14px";
      link.style.borderRadius = "8px";
      link.style.background = "#e11d48";
      link.style.color = "#ffffff";
      link.style.fontWeight = "700";
      link.style.textDecoration = "none";
      guidance.appendChild(link);
    }

    if (texto) {
      const p = document.createElement("p");
      p.textContent = texto;
      guidance.appendChild(p);
    }
  }

  if (guidanceButton && accountEmail) {
    guidanceButton.addEventListener("click", (e) => {
      e.preventDefault();
      const correo = accountEmail.value.trim().toLowerCase();

      if (!correo) {
        mostrarMensaje("Falta el correo", "Ingresá un correo válido antes de continuar.");
        return;
      }

      if (fuenteActiva) {
        fuenteActiva.close();
        fuenteActiva = null;
      }

      const textoOriginal = guidanceButton.innerHTML;
      guidanceButton.disabled = true;
      guidanceButton.textContent = "Buscando código...";
      mostrarMensaje(
        "Buscando código...",
        `Revisando ${correo}. Si el servidor estaba en reposo puede demorar hasta 50 segundos.`
      );

      const url = `${BACKEND_URL}/api/watch-code?email=${encodeURIComponent(correo)}`;
      const es = new EventSource(url);
      fuenteActiva = es;
      let finalizado = false;

      const terminar = () => {
        finalizado = true;
        es.close();
        if (fuenteActiva === es) fuenteActiva = null;
        guidanceButton.disabled = false;
        guidanceButton.innerHTML = textoOriginal;
      };

      es.addEventListener("status", (ev) => {
        const datos = JSON.parse(ev.data);
        mostrarMensaje("Esperando...", datos.message);
      });

      es.addEventListener("code", (ev) => {
        const datos = JSON.parse(ev.data);
        const detalle = datos.subject ? `Correo: ${datos.subject}` : "Listo para usar.";

        if (datos.loginLink && !datos.code) {
          mostrarMensaje("Enlace de ingreso encontrado", detalle, null, datos.loginLink);
        } else if (datos.code) {
          mostrarMensaje(
            `Código de ${String(datos.code).length} dígitos encontrado`,
            detalle,
            datos.code,
            datos.loginLink || null
          );
        } else {
          mostrarMensaje("Aviso", "Se recibió el correo pero sin código ni enlace.");
        }

        terminar();
      });

      es.addEventListener("timeout", (ev) => {
        const datos = JSON.parse(ev.data);
        mostrarMensaje("Aviso", datos.message);
        terminar();
      });

      es.addEventListener("error", () => {
        if (finalizado) return;
        mostrarMensaje(
          "No se pudo conectar",
          "Verificá que el servidor esté encendido y que la dirección del backend sea correcta."
        );
        terminar();
      });
    });
  }
});
