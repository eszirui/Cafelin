const eventos = [
    { nombre: "Taller de Barista", fecha: "22 Mayo 2025", precio: "50€", imagen: "img/evento2.jpg" },
    { nombre: "Cata de Café Especial", fecha: "15 Junio 2025", precio: "10€", imagen: "img/evento1.webp" },
    { nombre: "Festival del Café", fecha: "30 Agosto 2025", precio: "10€", imagen: "img/evento3.jpg" }
  ];
  
  function renderEventos() {
    const grid = document.getElementById("gridEventos");
    grid.innerHTML = "";
  
    eventos.forEach((evento, index) => {
      const col = document.createElement("div");
      col.className = "col-lg-4 col-md-6 mb-4";
  
      col.innerHTML = `
        <div class="evento-card fade-in" style="animation-delay: ${index * 0.1}s;">
         <a href="${evento.nombre}.html" class ="evento-card">
            <img src="${evento.imagen}" alt="${evento.nombre}" class="evento-img">
            <div class="evento-info text-center p-3">
                <h5>${evento.nombre}</h5>
                <p class="text-muted">${evento.fecha}</p>
                <p> <strong>${evento.precio} </strong></p>
            </div>
         </a>
        </div>
      `;
  
      grid.appendChild(col); 
    });
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      document.getElementById("loader").style.display = "none";
      document.getElementById("content").style.display = "block";
  
      renderEventos();
    }, 1000);
  });