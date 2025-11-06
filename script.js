/* // script.js

// Obtiene el formulario por su ID
const loginForm = document.getElementById('loginForm');

// Credenciales válidas predefinidas (SOLO PARA PRUEBA LOCAL)
const USUARIO_VALIDO = "admin";
const CONTRASENA_VALIDA = "clave123";

// Agrega un "escuchador" de eventos para cuando se intenta enviar el formulario
loginForm.addEventListener('submit', function(event) {
    // 1. Evita que el formulario se envíe de forma predeterminada (lo que recargaría la página)
    event.preventDefault();

    // 2. Obtiene los valores ingresados por el usuario
    const usuarioInput = document.getElementById('usuario').value;
    const contrasenaInput = document.getElementById('contrasena').value;

    // 3. Compara los valores ingresados con las credenciales válidas
    if (usuarioInput === USUARIO_VALIDO && contrasenaInput === CONTRASENA_VALIDA) {
        
        // 4. AUTENTICACIÓN EXITOSA: Redirige a la página de bienvenida
        alert("¡Inicio de sesión exitoso!");
        window.location.href = "dashboard.html"; 
        
    } else {
        
        // 5. AUTENTICACIÓN FALLIDA: Muestra un mensaje de error
        alert("Error de inicio de sesión: Usuario o Contraseña incorrectos.");
        
        // Opcional: Limpiar los campos de contraseña después de un fallo
        document.getElementById('contrasena').value = "";
    }
}); */
// script.js

// Obtiene el formulario y el elemento donde mostraremos el error
const loginForm = document.getElementById('loginForm');
const mensajeError = document.getElementById('mensajeError');

// Credenciales válidas predefinidas (SOLO PARA PRUEBA LOCAL)
const USUARIO_VALIDO = "admin";
const CONTRASENA_VALIDA = "clave123";

// 🔄 LÍNEA MODIFICADA: Ahora apunta a la pantalla de confirmación 
const PAGINA_DESTINO = "confirmacion.html"; 

// Función principal que se ejecuta al enviar el formulario
loginForm.addEventListener('submit', function(event) {
    
    // Evita que el formulario haga el envío HTTP por defecto (recargar página)
    event.preventDefault();

    // Obtiene los valores de los campos, eliminando espacios en blanco (trim)
    const usuarioInput = document.getElementById('usuario').value.trim();
    const contrasenaInput = document.getElementById('contrasena').value.trim();

    // Oculta el mensaje de error anterior
    mensajeError.style.display = 'none';
    mensajeError.textContent = '';

    // Validar que los campos no estén vacíos
    if (usuarioInput === "" || contrasenaInput === "") {
        mensajeError.textContent = "Por favor, ingresa tu usuario y contraseña.";
        mensajeError.style.display = 'block';
        return; 
    }

    // ⭐️ Lógica de Autenticación Local ⭐️
    if (usuarioInput === USUARIO_VALIDO && contrasenaInput === CONTRASENA_VALIDA) {
        
        // AUTENTICACIÓN EXITOSA: Redirige a la página de confirmación
        window.location.href = PAGINA_DESTINO; 
        
    } else {
        
        // AUTENTICACIÓN FALLIDA: Muestra un error visible
        mensajeError.textContent = "Error: Usuario o Contraseña incorrectos.";
        mensajeError.style.display = 'block';
        
        // Limpiar la contraseña para un nuevo intento
        document.getElementById('contrasena').value = "";
    }
});