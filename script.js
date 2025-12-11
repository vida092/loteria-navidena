let mostrandoFrente = false;
const totalCartas = 36; 
  const logo = document.getElementById("logo");

  logo.addEventListener("click", () => {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    } else if (document.documentElement.webkitRequestFullscreen) { // Safari
      document.documentElement.webkitRequestFullscreen();
    } else if (document.documentElement.msRequestFullscreen) { // IE11
      document.documentElement.msRequestFullscreen();
    }
  });

let cartasDisponibles = Array.from({ length: totalCartas }, (_, i) => i + 1);
let cartasJugadas = [];

const marco = document.getElementById("marco");
const imgFrontal = document.getElementById("carta-img");
const btnJugar = document.getElementById("btn-jugar");
const btnNuevo = document.getElementById("btn-nuevo");
const gridJugadas = document.getElementById("grid-jugadas");


function obtenerCartaAleatoria() {
  if (cartasDisponibles.length === 0) {
    alert("Ya no quedan cartas por mostrar.");
    return null;
  }
  const index = Math.floor(Math.random() * cartasDisponibles.length);
  const carta = cartasDisponibles[index];
  cartasDisponibles.splice(index, 1); // quitar de disponibles
  cartasJugadas.push(carta);         // agregar a jugadas
  return carta;
}


function agregarAlGrid(numCarta) {
  const img = document.createElement("img");
  img.src = `${numCarta}_nav.jpg`;
  img.alt = `Carta ${numCarta}`;
  gridJugadas.appendChild(img);
}

// Evento Jugar carta
btnJugar.addEventListener("click", () => {
  marco.classList.toggle("volteada");

  if (!mostrandoFrente) {
    // Mostrar carta aleatoria 
    setTimeout(() => {
      const carta = obtenerCartaAleatoria();
      if (carta !== null) {
        imgFrontal.src = `${carta}_nav.jpg`;
        imgFrontal.alt = `Carta ${carta}`;
        agregarAlGrid(carta); // se agrega al grid
      }
      mostrandoFrente = true;
    }, 100);
  } else {
    // Volver al logo (cambiar casi al final)
    setTimeout(() => {
      imgFrontal.src = "carta_logo.jpg";
      imgFrontal.alt = "Reverso de la carta";
      mostrandoFrente = false;
    }, 900);
  }
});

//  Juego nuevo
btnNuevo.addEventListener("click", () => {
  cartasDisponibles = Array.from({ length: totalCartas }, (_, i) => i + 1);
  cartasJugadas = [];

  // Reset a logo
  imgFrontal.src = "carta_logo.jpg";
  imgFrontal.alt = "Reverso de la carta";
  mostrandoFrente = false;
  marco.classList.remove("volteada");

  // Limpiar grid
  gridJugadas.innerHTML = "<img id='carta-img' src='carta_logo.jpg'>";

  console.log("Juego nuevo iniciado ");
});
