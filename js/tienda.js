const productos = [
    { nombre: "Espresso Colombia", origen: "Colombia", tueste: "Oscuro", intensidad: "Alta", precio: "15.50€", imagen: "img/eco.jpg" },
    { nombre: "Latte  Perú ", origen: "Perú", tueste: "Medio", intensidad: "Media", precio: "14.00€", imagen: "img/pef.jpg" },
    { nombre: "Americano Etiopía", origen: "Etiopía", tueste: "Claro", intensidad: "Baja", precio: "13.50€", imagen: "img/ecrem.jpg" },
    { nombre: "Mocha Colombia", origen: "Colombia", tueste: "Medio", intensidad: "Media", precio: "14.20€", imagen: "img/mco.jpg" },
    { nombre: "Flat White Etiopía", origen: "Etiopía", tueste: "Claro", intensidad: "Baja", precio: "13.80€", imagen: "img/eet.jpg" },
    { nombre: "Cappuccino Perú", origen: "Perú", tueste: "Medio", intensidad: "Alta", precio: "14.30€", imagen: "img/peq.jpg" }
  ];

  function renderProductos(lista) {
    const grid = document.getElementById("gridProductos");
    grid.innerHTML = "";
  
    lista.forEach((producto, index) => {
      const col = document.createElement("div");
  
      col.className = "col-12 col-md-6 col-lg-4 mb-4";  
  
      col.innerHTML = `
        <div class="producto-card fade-in" style="animation-delay: ${index * 0.1}s;">
          <a href="${producto.nombre}.html" class ="producto-card" style="text-decoration: none; color: inherit;">
            <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-img" style="width:100%; border-radius: 10px;">
            <div class="producto-info text-center mt-2">
                <h5 class="fw-bold">${producto.nombre}</h5>
                <p class="text-muted small mb-1">${producto.origen} - ${producto.tueste} - ${producto.intensidad}</p>
                <div class="producto-precio text-success fw-semibold">${producto.precio}</div>
            </div>
          </a>
        </div>
      `;
  
      grid.appendChild(col);
    });
  }

  function aplicarFiltros() {
    const origen = document.getElementById("filtroOrigen").value.toLowerCase();
    const tueste = document.getElementById("filtroTueste").value.toLowerCase();
    const intensidad = document.getElementById("filtroIntensidad").value.toLowerCase();
    const busqueda = document.getElementById("filtroBusqueda").value.toLowerCase();

    const filtrados = productos.filter(producto => {
      const matchOrigen = !origen || producto.origen.toLowerCase() === origen;
      const matchTueste = !tueste || producto.tueste.toLowerCase() === tueste;
      const matchIntensidad = !intensidad || producto.intensidad.toLowerCase() === intensidad;
      const matchBusqueda = !busqueda || producto.nombre.toLowerCase().includes(busqueda);

      return matchOrigen && matchTueste && matchIntensidad && matchBusqueda;
    });

    renderProductos(filtrados);
  }

  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      document.getElementById("loader").style.display = "none";
      document.getElementById("content").style.display = "block";

      renderProductos(productos);

      document.getElementById("filtroOrigen").addEventListener("change", aplicarFiltros);
      document.getElementById("filtroTueste").addEventListener("change", aplicarFiltros);
      document.getElementById("filtroIntensidad").addEventListener("change", aplicarFiltros);
      document.getElementById("filtroBusqueda").addEventListener("input", aplicarFiltros);
    }, 1500);
  });