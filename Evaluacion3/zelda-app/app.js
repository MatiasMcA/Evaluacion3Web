
let todosLosJuegos = []; 

const botonesNav = document.querySelectorAll(".nav-btn");
const secciones = document.querySelectorAll(".seccion");

botonesNav.forEach(function (btn) {
  btn.addEventListener("click", function () {
    
    botonesNav.forEach(function (b) { b.classList.remove("activo"); });
    btn.classList.add("activo");

    secciones.forEach(function (s) { s.classList.add("oculto"); });

    var seccionId = "seccion-" + btn.dataset.seccion;
    document.getElementById(seccionId).classList.remove("oculto");

    if (btn.dataset.seccion === "favoritos") {
      renderizarFavoritos();
    }
  });
});

function cargarJuegos() {
  fetch("juegos.json")
    .then(function (respuesta) {
      if (!respuesta.ok) {
        throw new Error("No se pudo cargar el archivo JSON");
      }
      return respuesta.json();
    })
    .then(function (juegos) {
      todosLosJuegos = juegos;
      renderizarJuegos(juegos);
    })
    .catch(function (error) {
      document.getElementById("contenedor-juegos").innerHTML =
        "<p class='mensaje-vacio'>Error al cargar los juegos. Asegúrate de abrir el proyecto con un servidor local.</p>";
      console.error("Error Fetch:", error);
    });
}

function renderizarJuegos(juegos) {
  var contenedor = document.getElementById("contenedor-juegos");
  contenedor.innerHTML = "";

  if (juegos.length === 0) {
    contenedor.innerHTML = "<p class='mensaje-vacio'>No se encontraron juegos.</p>";
    return;
  }

  juegos.forEach(function (juego) {
    var tarjeta = crearTarjeta(juego);
    contenedor.appendChild(tarjeta);
  });
}


function crearTarjeta(juego) {
  var favoritos = obtenerFavoritos();
  var esFavorito = favoritos.some(function (f) { return f.id === juego.id; });

  var tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");

  var titulo = document.createElement("h3");
  titulo.classList.add("tarjeta__titulo");
  titulo.textContent = juego.titulo;

  var meta = document.createElement("p");
  meta.classList.add("tarjeta__meta");
  meta.textContent = juego.consola + " · " + juego.anio;

  var desc = document.createElement("p");
  desc.classList.add("tarjeta__desc");
  desc.textContent = juego.descripcion;

  var puntuacion = document.createElement("p");
  puntuacion.classList.add("tarjeta__puntuacion");
  puntuacion.textContent = " Puntuación: " + juego.puntuacion + " / 100";

  var btnFav = document.createElement("button");
  btnFav.classList.add("tarjeta__btn-fav");
  btnFav.textContent = esFavorito ? " Guardado" : " Guardar favorito";
  if (esFavorito) {
    btnFav.classList.add("guardado");
  }

  btnFav.addEventListener("click", function () {
    toggleFavorito(juego, btnFav);
  });

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(meta);
  tarjeta.appendChild(desc);
  tarjeta.appendChild(puntuacion);
  tarjeta.appendChild(btnFav);

  return tarjeta;
}


var buscador = document.getElementById("buscador");


buscador.addEventListener("keyup", function () {
  filtrarJuegos();
});


buscador.addEventListener("input", function () {
  filtrarJuegos();
});

function filtrarJuegos() {
  var termino = buscador.value.toLowerCase().trim();
  var filtrados = todosLosJuegos.filter(function (juego) {
    return (
      juego.titulo.toLowerCase().includes(termino) ||
      juego.consola.toLowerCase().includes(termino)
    );
  });
  renderizarJuegos(filtrados);
}


function obtenerFavoritos() {
  var datos = localStorage.getItem("zelda_favoritos");
  return datos ? JSON.parse(datos) : [];
}

function guardarFavoritos(favoritos) {
  localStorage.setItem("zelda_favoritos", JSON.stringify(favoritos));
}

function toggleFavorito(juego, boton) {
  var favoritos = obtenerFavoritos();
  var indice = favoritos.findIndex(function (f) { return f.id === juego.id; });

  if (indice === -1) {
    
    favoritos.push(juego);
    boton.textContent = " Guardado";
    boton.classList.add("guardado");
  } else {
    
    favoritos.splice(indice, 1);
    boton.textContent = " Guardar favorito";
    boton.classList.remove("guardado");
  }

  guardarFavoritos(favoritos);
}

function renderizarFavoritos() {
  var contenedor = document.getElementById("contenedor-favoritos");
  contenedor.innerHTML = "";
  var favoritos = obtenerFavoritos();

  if (favoritos.length === 0) {
    contenedor.innerHTML = "<p class='mensaje-vacio'>Aún no tienes favoritos guardados.</p>";
    return;
  }

  favoritos.forEach(function (juego) {
    var tarjeta = crearTarjeta(juego);
    contenedor.appendChild(tarjeta);
  });
}


var btnLimpiar = document.getElementById("btn-limpiar-favoritos");
btnLimpiar.addEventListener("click", function () {
  if (confirm("¿Quieres eliminar todos tus favoritos?")) {
    localStorage.removeItem("zelda_favoritos");
    renderizarFavoritos();
  }
});

var form = document.getElementById("form-comentario");
var campoNombre    = document.getElementById("campo-nombre");
var campoEmail     = document.getElementById("campo-email");
var campoJuego     = document.getElementById("campo-juego");
var campoComentario = document.getElementById("campo-comentario");
var campoConfirmar = document.getElementById("campo-confirmar");
var contadorChars  = document.getElementById("contador-chars");


campoComentario.addEventListener("input", function () {
  var largo = campoComentario.value.length;
  contadorChars.textContent = largo + " / 20 mínimo";
});


campoJuego.addEventListener("change", function () {
  limpiarError(campoJuego, "error-juego");
});


function mostrarError(campo, idError, mensaje) {
  campo.classList.remove("campo-ok");
  campo.classList.add("campo-error");
  document.getElementById(idError).textContent = mensaje;
}

function mostrarOk(campo, idError) {
  campo.classList.remove("campo-error");
  campo.classList.add("campo-ok");
  document.getElementById(idError).textContent = "";
}

function limpiarError(campo, idError) {
  campo.classList.remove("campo-error", "campo-ok");
  document.getElementById(idError).textContent = "";
}


function validarFormulario() {
  var valido = true;

  
  if (campoNombre.value.trim() === "") {
    mostrarError(campoNombre, "error-nombre", "El nombre es obligatorio.");
    valido = false;
  
  } else if (campoNombre.value.trim().length < 3) {
    mostrarError(campoNombre, "error-nombre", "El nombre debe tener al menos 3 caracteres.");
    valido = false;
  } else {
    mostrarOk(campoNombre, "error-nombre");
  }

  
  var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (campoEmail.value.trim() === "") {
    mostrarError(campoEmail, "error-email", "El correo es obligatorio.");
    valido = false;
  } else if (!regexEmail.test(campoEmail.value.trim())) {
    mostrarError(campoEmail, "error-email", "El formato del correo no es válido.");
    valido = false;
  } else {
    mostrarOk(campoEmail, "error-email");
  }


  if (campoJuego.value === "") {
    mostrarError(campoJuego, "error-juego", "Debes seleccionar un juego.");
    valido = false;
  } else {
    mostrarOk(campoJuego, "error-juego");
  }

  
  if (campoComentario.value.trim() === "") {
    mostrarError(campoComentario, "error-comentario", "El comentario es obligatorio.");
    valido = false;
  } else if (campoComentario.value.trim().length < 20) {
    mostrarError(campoComentario, "error-comentario", "El comentario debe tener al menos 20 caracteres.");
    valido = false;
  } else {
    mostrarOk(campoComentario, "error-comentario");
  }

  
  if (campoConfirmar.value.trim() === "") {
    mostrarError(campoConfirmar, "error-confirmar", "Debes confirmar tu correo.");
    valido = false;
  } else if (campoConfirmar.value.trim() !== campoEmail.value.trim()) {
    mostrarError(campoConfirmar, "error-confirmar", "Los correos no coinciden.");
    valido = false;
  } else {
    mostrarOk(campoConfirmar, "error-confirmar");
  }

  return valido;
}


form.addEventListener("submit", function (evento) {

  evento.preventDefault();

  if (!validarFormulario()) {
    return; 
  }

  
  publicarComentario(
    campoNombre.value.trim(),
    campoJuego.value,
    campoComentario.value.trim()
  );


  form.reset();
  contadorChars.textContent = "0 / 20 mínimo";
  
  [campoNombre, campoEmail, campoJuego, campoComentario, campoConfirmar].forEach(function (c) {
    c.classList.remove("campo-ok", "campo-error");
  });
});


function publicarComentario(nombre, juego, texto) {
  var lista = document.getElementById("lista-comentarios");

  var item = document.createElement("div");
  item.classList.add("comentario-item");

  var elNombre = document.createElement("p");
  elNombre.classList.add("comentario-item__nombre");
  elNombre.textContent = nombre;

  var elJuego = document.createElement("p");
  elJuego.classList.add("comentario-item__juego");
  elJuego.textContent = "Juego favorito: " + juego;

  var elTexto = document.createElement("p");
  elTexto.classList.add("comentario-item__texto");
  elTexto.textContent = texto;

  var btnBorrar = document.createElement("button");
  btnBorrar.classList.add("comentario-item__borrar");
  btnBorrar.textContent = "✕";
  btnBorrar.setAttribute("title", "Borrar comentario");


  btnBorrar.addEventListener("click", function () {
    lista.removeChild(item);
  });

  item.appendChild(elNombre);
  item.appendChild(elJuego);
  item.appendChild(elTexto);
  item.appendChild(btnBorrar);

  lista.insertBefore(item, lista.firstChild); 
}

cargarJuegos();