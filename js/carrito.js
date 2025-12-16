import {eliminarProducto, vaciarCarrito} from "./funcionesCarrito.js";
import { obtenerCarrito} from "./storage.js";
import {actualizarContador} from "./ui.js";

const renderizarCarrito = () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    const contenedor = document.getElementById("contenedor-carrito");
    const divAccionesCarrito = document.getElementById("acciones-carrito");

    contenedor.innerHTML = "";
    divAccionesCarrito.innerHTML = "";

    if (!carrito.lenght) {
        const mensaje =document.createElement("p");
        mensaje.classList.add("mensaje-carrito-vacio");
        mensaje.textContent = " tu carrito esta vacio";

        contenedor.appendChild(mensaje);
        return
    }
    carrito.forEach((producto, indice) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card");

        const img = document.createElement("img");
        img.alt = producto.nombre;
        img.src = `../${producto.img}`;

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.textContent = `$${producto.precio}`;

        const btnEliminar = document.createElement("button");
        btnEliminar.classList.add("btn");
        btnEliminar.classList.add("btn-eliminar-carrito");
        btnEliminar.textContent = "eliminar producto";

        btnEliminar.addEventListener("click", () => {
           eliminarProducto(indice);
           renderizarCarrito()
        });
        tarjeta.appendChild(img);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(boton);

        contenedor.appendChild(tarjeta);
    });

    const btnVaciar = document.createElement("button");
    btnVaciar.classList.add("btn");
    btnVaciar.classList.add("btn.vaciar-carrito");

    btnVaciar.addEventListener("click", () => {
        vaciarCarrito();
        renderizarCarrito();

    });
    divAccionesCarrito.appendChild(btnVaciar);


};

document.addEventListener("DOMContentloaded", () => {renderizarCarrito();});