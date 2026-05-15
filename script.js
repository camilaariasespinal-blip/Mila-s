// Carrusel
let currentSlide = 0;

function showSlide(n) {
    const slides = document.getElementById('slides');
    const totalSlides = slides.children.length;
    currentSlide = (n + totalSlides) % totalSlides;
    slides.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Carrito de compras
function agregarAlCarrito(nombre, precio) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    const producto = carrito.find(item => item.nombre === nombre);
    if (producto) {
        producto.cantidad += 1;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    
    localStorage.setItem('carrito', JSON.stringify(carrito));
    alert(nombre + ' agregado al carrito');
}

function mostrarCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const carritoVacio = document.getElementById('carrito-vacio');
    const carritoContenido = document.getElementById('carrito-contenido');
    const itemsCarrito = document.getElementById('items-carrito');
    
    if (carrito.length === 0) {
        carritoVacio.style.display = 'block';
        carritoContenido.style.display = 'none';
        return;
    }
    
    carritoVacio.style.display = 'none';
    carritoContenido.style.display = 'block';
    itemsCarrito.innerHTML = '';
    let total = 0;
    
    carrito.forEach((item, index) => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        
        itemsCarrito.innerHTML += `
            <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px;">${item.nombre}</td>
                <td style="padding: 10px; text-align: center;">
                    <input type="number" value="${item.cantidad}" min="1" 
                    onchange="actualizarCantidad(${index}, this.value)" style="width: 50px;">
                </td>
                <td style="padding: 10px; text-align: right;">$${item.precio.toFixed(2)}</td>
                <td style="padding: 10px; text-align: right;">$${subtotal.toFixed(2)}</td>
                <td style="padding: 10px; text-align: center;">
                    <button onclick="eliminarDelCarrito(${index})" style="background-color: #ff4444; color: white; border: none; padding: 5px 10px; cursor: pointer;">Eliminar</button>
                </td>
            </tr>
        `;
    });
    
    document.getElementById('total-carrito').innerText = total.toFixed(2);
}

function actualizarCantidad(index, cantidad) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    cantidad = parseInt(cantidad);
    if (cantidad > 0) {
        carrito[index].cantidad = cantidad;
        localStorage.setItem('carrito', JSON.stringify(carrito));
        mostrarCarrito();
    }
}

function eliminarDelCarrito(index) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito.splice(index, 1);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    mostrarCarrito();
}

function limpiarCarrito() {
    localStorage.removeItem('carrito');
    mostrarCarrito();
}

function comprar() {
    alert('¡Gracias por tu compra! Esta es una demostración.');
    limpiarCarrito();
}

// Agregar event listeners a los botones del carrito
document.addEventListener('DOMContentLoaded', function() {
    const botonesCarrito = document.querySelectorAll('.carrito');
    
    botonesCarrito.forEach(boton => {
        boton.addEventListener('click', function() {
            const productoDiv = this.closest('.producto');
            const nombre = productoDiv.querySelector('h3').textContent;
            const precioTexto = productoDiv.querySelector('.precio-nuevo').textContent;
            const precio = parseFloat(precioTexto.replace('$', ''));
            agregarAlCarrito(nombre, precio);
        });
    });
    
    // Mostrar carrito si estamos en la página del carrito
    if (document.getElementById('carrito-vacio')) {
        mostrarCarrito();
    }
});

// Cargar carrito al abrir carrito.html
if (window.location.pathname.includes('carrito.html')) {
    mostrarCarrito();
}





function moverCarrusel(direccion){

let carrusel = document.getElementById("carrusel");

let scroll = 200;

carrusel.scrollLeft += direccion * scroll;

}






let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function cargarCarrito(){

let itemsContainer = document.getElementById("items-carrito");
let carritoVacio = document.getElementById("carrito-vacio");
let carritoContenido = document.getElementById("carrito-contenido");
let total = 0;

itemsContainer.innerHTML = "";

if(carrito.length === 0){

carritoVacio.style.display = "block";
carritoContenido.style.display = "none";

return;

}

carritoVacio.style.display = "none";
carritoContenido.style.display = "block";

carrito.forEach((producto,index)=>{

let fila = document.createElement("tr");

let subtotal = producto.precio * producto.cantidad;
total += subtotal;

fila.innerHTML = `
<td style="padding:10px;">${producto.nombre}</td>
<td style="text-align:center;">${producto.cantidad}</td>
<td style="text-align:right;">$${producto.precio}</td>
<td style="text-align:right;">$${subtotal}</td>
<td style="text-align:center;">
<button onclick="eliminarProducto(${index})">❌</button>
</td>
`;

itemsContainer.appendChild(fila);

});

document.getElementById("total-carrito").textContent = total.toFixed(2);

}

function eliminarProducto(index){

carrito.splice(index,1);

localStorage.setItem("carrito",JSON.stringify(carrito));

cargarCarrito();

}

function limpiarCarrito(){

carrito = [];

localStorage.removeItem("carrito");

cargarCarrito();

}

function comprar(){

alert("Gracias por tu compra 🛍️");

limpiarCarrito();

}

document.addEventListener("DOMContentLoaded",cargarCarrito);













