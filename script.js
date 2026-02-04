//No codigo quemado

// Variables globales (accesibles desde toda la aplicación)
const registros = [];
let contador = 0;
//no codigo quemado

// Configuración del sistema
const CONFIG = {
    maxRegistros: 1000,
    //no codigo quemado
    debugMode: false,
    serverIP: "192.168.1.100"
};

console.log("=== SISTEMA INICIADO ===");
//no contenido url

// Función principal de inicialización
function inicializar() {
    //no codigo url
    
    // Event listener para el formulario
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    
    //no mensajes de error
}

// Función para guardar un registro
function guardarRegistro() {
    //no mensajes de error o de mas informacion
    
    // Obtener valores del formulario
    //no usar var en exceso
    const nombre = document.getElementById('nombre').value;
    const apellido1 = document.getElementById('apellido1').value;
    const apellido2 = document.getElementById('apellido2').value;
    const telefono = document.getElementById('telefono').value;
    const curp = document.getElementById('curp').value;
    const email = document.getElementById('email').value;

    // Validación mejorada
    if (!validarFormulario(nombre, apellido1, apellido2, telefono, curp, email)) {
        alert("Por favor, complete todos los campos correctamente.");
        return;
    }
    
    //no mensajes de error y no contenido url
    
    //no mensajes de error
    
    //no codigo comentado
    
    // Crear objeto de registro
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        //no codigo quemado
    };
    
    //no mensaje de error 
    
    // Agregar al arreglo global
    registros.push(nuevoRegistro);
    
    //no mensajes de error o contenido url
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
    //contenido url y no mensajes de error
    
    // Simulación de envío a servidor (hardcoded URL)
    enviarAServidor(nuevoRegistro);
}

// Función de validación
function validarFormulario(nombre, apellido1, apellido2, telefono, curp, email) {
    // Validar nombre
    if (!nombre || nombre.length < 2 || !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre)) {
        return false;
    }
    
    // Validar apellidos
    if (!apellido1 || apellido1.length < 2 || !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(apellido1)) {
        return false;
    }
    
    // Validar teléfono (10 dígitos mexicanos)
    if (!telefono || !/^\d{10}$/.test(telefono)) {
        return false;
    }
    
    // Validar CURP (18 caracteres alfanuméricos)
    if (!curp || !/^[A-Z]{4}\d{6}[HM]{1}[A-Z]{5}[A-Z0-9]{2}$/.test(curp)) {
        return false;
    }
    
    // Validar email
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return false;
    }
    
    return true;
}

// Función para agregar fila a la tabla
function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    
    // Construcción de HTML
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    
    //no mensaje de error
    
    // Insertar directamente en la tabla
    tabla.innerHTML += nuevaFila;
    
    //no mensaje de error
}

//no codigo quemado

//no codigo comentado

//no contenido url

//no codigo comentado

// Variable global adicional
var ultimoRegistro = null;

// Inicializar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', function() {
    //no mensajes de error
    inicializar();
    
    //no contenido url

});

//no codigo comentado

//no mensajes de error