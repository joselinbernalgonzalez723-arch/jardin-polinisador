// ============================================
// JARDÍN POLINIZADOR EN TRASPATIO
// Lógica principal - main.js
// ============================================

// --- Navegación entre secciones ---
function mostrarSeccion(id) {
  // Ocultar todas las secciones
  document.querySelectorAll('.seccion').forEach(function(sec) {
    sec.classList.remove('activo');
  });

  // Mostrar la sección solicitada
  var seccion = document.getElementById(id);
  if (seccion) seccion.classList.add('activo');

  // Actualizar estado de los enlaces de nav
  document.querySelectorAll('.nav-links a').forEach(function(enlace) {
    enlace.classList.remove('activo');
    if (enlace.getAttribute('data-seccion') === id) {
      enlace.classList.add('activo');
    }
  });

  // Scroll suave al inicio
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- Validación del formulario de registro ---
function validarCampo(input, msgError, condicion) {
  if (!condicion) {
    input.classList.add('error');
    msgError.classList.add('visible');
    return false;
  } else {
    input.classList.remove('error');
    msgError.classList.remove('visible');
    return true;
  }
}

function registrarUsuario(event) {
  event.preventDefault();

  var nombre    = document.getElementById('nombre');
  var correo    = document.getElementById('correo');
  var clave     = document.getElementById('clave');
  var grupo     = document.getElementById('grupo');
  var rol       = document.getElementById('rol');

  var errNombre = document.getElementById('err-nombre');
  var errCorreo = document.getElementById('err-correo');
  var errClave  = document.getElementById('err-clave');
  var errGrupo  = document.getElementById('err-grupo');
  var errRol    = document.getElementById('err-rol');

  var valido = true;

  // Validar nombre (mínimo 3 caracteres)
  valido = validarCampo(
    nombre, errNombre,
    nombre.value.trim().length >= 3
  ) && valido;

  // Validar correo con expresión regular básica
  var regCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  valido = validarCampo(
    correo, errCorreo,
    regCorreo.test(correo.value.trim())
  ) && valido;

  // Validar contraseña mínimo 6 caracteres
  valido = validarCampo(
    clave, errClave,
    clave.value.trim().length >= 6
  ) && valido;

  // Validar grupo
  valido = validarCampo(
    grupo, errGrupo,
    grupo.value.trim().length >= 1
  ) && valido;

  // Validar que se haya seleccionado un rol
  valido = validarCampo(
    rol, errRol,
    rol.value !== ''
  ) && valido;

  var msgExito = document.getElementById('msg-exito');
  var msgError = document.getElementById('msg-error-global');

  // Ocultar mensajes previos
  msgExito.classList.remove('visible');
  msgError.classList.remove('visible');

  if (!valido) {
    msgError.textContent = '⚠️ Por favor completa todos los campos correctamente antes de continuar.';
    msgError.classList.add('visible');
    return;
  }

  // Simulación de envío a base de datos
  // En el servidor real, aquí iría un fetch() al script PHP/backend
  var datos = {
    nombre: nombre.value.trim(),
    correo: correo.value.trim(),
    grupo:  grupo.value.trim(),
    rol:    rol.value
  };

  console.log('Usuario a registrar:', datos);

  // Mensaje de confirmación visual
  var rolTexto = datos.rol === 'admin' ? 'Administrador' : 'Usuario';
  msgExito.innerHTML =
    '✅ <strong>¡Registro exitoso!</strong><br>' +
    'Bienvenido/a, <strong>' + datos.nombre + '</strong>.<br>' +
    'Rol asignado: <strong>' + rolTexto + '</strong> · Grupo: <strong>' + datos.grupo + '</strong>';
  msgExito.classList.add('visible');

  // Limpiar el formulario
  nombre.value = '';
  correo.value = '';
  clave.value  = '';
  grupo.value  = '';
  rol.value    = '';

  // Quitar clases de error
  [nombre, correo, clave, grupo, rol].forEach(function(campo) {
    campo.classList.remove('error');
  });
  [errNombre, errCorreo, errClave, errGrupo, errRol].forEach(function(e) {
    e.classList.remove('visible');
  });
}

// --- Actualizar descripción del rol al cambiar la selección ---
function actualizarDescripcionRol() {
  var rol = document.getElementById('rol').value;
  var info = document.getElementById('rol-descripcion');
  if (rol === 'admin') {
    info.textContent = 'El administrador podrá gestionar información del jardín en etapas posteriores.';
  } else if (rol === 'usuario') {
    info.textContent = 'El usuario podrá consultar la app y registrar información básica.';
  } else {
    info.textContent = '';
  }
}

// --- Inicialización al cargar la página ---
document.addEventListener('DOMContentLoaded', function() {
  // Mostrar inicio por defecto
  mostrarSeccion('inicio');

  // Listeners de navegación
  document.querySelectorAll('.nav-links a').forEach(function(enlace) {
    enlace.addEventListener('click', function(e) {
      e.preventDefault();
      var destino = this.getAttribute('data-seccion');
      if (destino) mostrarSeccion(destino);
    });
  });

  // Listener del formulario de registro
  var form = document.getElementById('form-registro');
  if (form) {
    form.addEventListener('submit', registrarUsuario);
  }

  // Listener del select de rol
  var rolSelect = document.getElementById('rol');
  if (rolSelect) {
    rolSelect.addEventListener('change', actualizarDescripcionRol);
  }
});
