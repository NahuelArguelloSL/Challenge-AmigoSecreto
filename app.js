
let listaAmigos = [];


let inputAmigo = document.getElementById("amigo"); //guarda el elemento del campo imput
let botonAdd = document.querySelector(".button-add"); //boton añadir
let ulLista = document.getElementById("listaAmigos");//agreagr a la lista visible
let ulResultado = document.getElementById("resultado");// boton


botonAdd.disabled = true; //activar el boton añadir

// Activar o desactivar el botón cuando el usuario escribe
inputAmigo.addEventListener("input", function () {
    if (inputAmigo.value.trim() !== "") {
        botonAdd.disabled = false;
    } else {
        botonAdd.disabled = true;
    }
});


function agregarAmigo() {
    let nombre = inputAmigo.value.trim();

    //controles necesarios primero vacio y solo nombres
    if (nombre === "") {
        alert("Por favor, escribe un nombre válido.");
        return;
    }
    if (!/^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]+$/.test(nombre)) {
        alert("El nombre solo puede contener letras.");
        return;
    }

    
    listaAmigos.push(nombre);

    let li = document.createElement("li");
    li.textContent = nombre;
    ulLista.appendChild(li);

    
    inputAmigo.value = "";
    botonAdd.disabled = true;
}


function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert("No hay nombres en la lista para sortear.");
        return;
    }

    //sortear los nombresad
    let indice = Math.floor(Math.random() * listaAmigos.length);
    let amigoSecreto = listaAmigos[indice];

    
    ulResultado.innerHTML = "";//limpiar
    let li = document.createElement("li");
    li.textContent = "! El amigo secreto es: " + amigoSecreto + "¡";
 
    ulResultado.appendChild(li);
   
      }
