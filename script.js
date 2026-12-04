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

  function mostrarMensaje(titulo, texto, codigo = null) {
    if (!guidance) {
      alert(`${titulo}${codigo ? `: ${codigo}` : ""}\n${texto || ""}`);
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

      const terminar = () => {
        es.close();
        if (fuenteActiva === es) fuenteActiva = null;
        guidanceButton.disabled = false;
        guidanceButton.innerHTML = textoOriginal;
      };

      es.addEventListener("status", (ev) => {
        const datos = JSON.parse(ev.data);
        mostrarMensaje("Esperando código...", datos.message);
      });

      es.addEventListener("code", (ev) => {
        const datos = JSON.parse(ev.data);
        mostrarMensaje(
          `Código de ${datos.code.length} dígitos encontrado`,
          datos.subject ? `Correo: ${datos.subject}` : "Listo para usar.",
          datos.code
        );
        terminar();
      });

      es.addEventListener("timeout", (ev) => {
        const datos = JSON.parse(ev.data);
        mostrarMensaje("Aviso", datos.message);
        terminar();
      });

      es.addEventListener("error", () => {
        mostrarMensaje(
          "No se pudo conectar",
          "Verificá que el servidor esté encendido y que la dirección del backend sea correcta."
        );
        terminar();
      });
    });
  }
});
