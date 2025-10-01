//Variable global- unica fuente 
let allProducts = [];

document.addEventListener("DOMContentLoaded", init);

async function init(){
    const data = await getProductos();
    //slice() hace una copia y no modifica el array original(data)
    allProducts = data.slice(); // copia de los productos 

    //Filtrar para mostrar en orden alfabetico A a la Z
     //sort(a,b) compara y ordena el array
     //localCompare() define como orenar: compara strings de manera alfabetica
    const productosOrdenados = allProducts.slice().sort((a,b)=> a.title.localeCompare(b.title));
    showListaProductos(productosOrdenados); //Lista inicial ordenada
    iniciarEventos()
};
//Obtener datos de los productos por medio de un punto final 
async function getProductos(){
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        // 1. Manejo del error HTTP
        if (!response.ok) {
            // Lanzamos un error específico para el 'catch'
            throw new Error(`Error: ${response.status} - No se pudo obtener la información.`);
        }
        const data = await response.json();
        return data; // Devuelve los datos si todo va bien
    } catch (error) {
        // 2. Manejo de CUALQUIER error (red, JSON mal formado, etc.)
        console.error("Hubo un fallo en la obtención de productos:", error.message);
        // Muestra un mensaje amigable al usuario en el DOM
        const divListaProductos = document.getElementById("lista-productos");
        divListaProductos.innerHTML = `<p class="fs-4 text-danger mt-3">Lo sentimos, no pudimos cargar los productos. Por favor, intente más tarde.</p>`;
        return []; // Retorna un array vacío para que el programa continúe
    }
};
//Funcion que agrupa e inicia los eventos DOM
function iniciarEventos(){
    showListadoFiltrado();
    showListaCategoria();
    reset()
}
//filtrar los productos por rango de precio minimo y maximo ingresado por el usuario
function filtrarPorPrecio(min, max, productos) {
    // Validación si no es un numero
    if (isNaN(min) || isNaN(max)) {
        alert("Please enter valid numbers for Min and Max prices");
        return; // corta la ejecución
    };
    //validacion que el minimo no sea mayor al maximo
    if (min > max) {
        alert("Min price cannot be greater than Max price");
        return;
    };

    //retorna cada producto que entre en e rango: menor o igual y mayor o igual al precio ingresado
  return productos.filter(prod => prod.price >= min && prod.price <= max);
};

//evento al boton para buscar productos filtrados por rangos ingresados en los input min y max
function showListadoFiltrado(){
    
    let inputMinimo = document.getElementById("input-minimo");
    let inputMaximo = document.getElementById("input-maximo");
    let btnBuscar = document.getElementById("btn-buscar");

    btnBuscar.addEventListener("click", ()=>{
        //segun un rango de  minimo y maximo ingreado
        let valorMinimo  = Number(inputMinimo.value);
        let valorMaximo = Number(inputMaximo.value);
        
       let filtrados = filtrarPorPrecio(valorMinimo,valorMaximo, allProducts);
       inputMaximo.value = "";
       inputMinimo.value = "";
       showListaProductos(filtrados);
    });
};

//Templeate: Mostrar cada producto por medio Inyeccion de HTML 
function showListaProductos(objeto){
    let divListaProductos = document.getElementById("lista-productos");
    divListaProductos.innerHTML = ""; // limpiar
        if(objeto.length === 0){ //informa al usuario que no hay productos en el rango ingresado
        divListaProductos.innerHTML = `<p class="fs-4 text-danger mt-3">No products found in this range.</p>`;
        return;
    };

    objeto.forEach(producto => {
        divListaProductos.innerHTML += `
        <div class="card col-sm-12 col-md-6 col-lg-4 " style="width: 18rem;">
           <img src=${producto.image} class="card-img-top" alt="...">
           <div class="card-body">
              <h5 class="card-title">${producto.title}</h5>
              <p class="card-text">${producto.description}</p>
              <p class="card-text">${producto.price}</p>
              <button class="btn btn-outline-dark" data-bs-toggle="modal" data-bs-target="#compra-realizada" >Comprar</button>
          </div>
       </div>
         `  
    });
}
  
//Filtra productos por categorias 
function filtrarCategoria(productos, categoria){
    //retorna cada producto que coincida con la categoria seleccionada
    return productos.filter(producto => producto.category == categoria);
};
//evento en el nav categorias para mostrar productos bajo esa clasificacion
function showListaCategoria(){
    let categorias = document.querySelectorAll(".category");
    categorias.forEach(categoria =>{
        categoria.addEventListener("click", (e)=>{
            //e.taget = etiqueta a en este caso
            let nombreCategoria = e.target.dataset.category;
            let filtrados = filtrarCategoria(allProducts, nombreCategoria);
            showListaProductos(filtrados);
        });
    });
};
//evento en el nav Inicio para reiniciar el contenido inicial (mostrar todos los productos)
function reset(){
    document.getElementById("home-nav").addEventListener("click",()=>{showListaProductos(allProducts)});
};
