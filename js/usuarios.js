
// REGI

const formularioRegistro = document.getElementById("formRegistro");

if (formularioRegistro) {

    formularioRegistro.addEventListener("submit", function(event) {
        event.preventDefault();

        let nombre = document.getElementById("nombre").value;
        let correo = document.getElementById("correo").value;
        let contrasena = document.getElementById("contrasena").value;
        let confirmar = document.getElementById("confirmar").value;
        let rol = document.getElementById("rol").value;

        if (contrasena !== confirmar) {
            alert("Las contraseñas no coinciden");
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        let existe = usuarios.find(usuario => usuario.correo === correo);

        if (existe) {
            alert("Este correo ya está registrado");
            return;
        }

        let nuevoUsuario = {
            nombre: nombre,
            correo: correo,
            contrasena: contrasena,
            rol: rol
        };

        usuarios.push(nuevoUsuario);

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Registro exitoso");

        window.location.href = "login.html";

    });

}


// inicio de sesión de usuario

const formularioLogin = document.getElementById("formLogin");

if (formularioLogin) {

    formularioLogin.addEventListener("submit", function(event) {

        event.preventDefault();

        let correo = document.getElementById("correo").value.trim().toLowerCase();
        let contrasena = document.getElementById("contrasena").value;

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // Buscar la cuenta
        let usuario = usuarios.find(usuario =>
            usuario.correo === correo &&
            usuario.contrasena === contrasena
        );

         if (!usuario) {

            alert("Correo o contraseña incorrectos");
            return;

        }

        // Guardar los datos de la sesion
        let usuarioActivo = {
            nombre: usuario.nombre,
            correo: usuario.correo,
            rol: usuario.rol
        };

        sessionStorage.setItem(
            "usuarioActivo",
            JSON.stringify(usuarioActivo)
        );

        
        if (usuario.rol === "admin") {

            window.location.href = "admin.html";

        } else if (usuario.rol === "usuario") {

            window.location.href = "progreso.html";

        } else {

            alert("Perfil de usuario no reconocido");

        }

    });

}

// Consulta de usuarios

const botonConsultar = document.getElementById("consultarUsuarios");

if (botonConsultar) {
    botonConsultar.addEventListener("click", function() {

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        let lista = document.getElementById("listaUsuarios");

        if (usuarios.length === 0) {
            lista.innerHTML = "<p>No hay usuarios registrados.</p>";
            return;
        }

        let tabla = `
            <table>
                <tr>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Rol</th>
                </tr>
        `;

        usuarios.forEach(function(usuario) {
            tabla += `
                <tr>
                    <td>${usuario.nombre}</td>
                    <td>${usuario.correo}</td>
                    <td>${usuario.rol}</td>
                </tr>
            `;
        });

        tabla += "</table>";

        lista.innerHTML = tabla;
    });
}

if (window.location.pathname.endsWith("admin.html")) {

    let sesionAdmin = JSON.parse(sessionStorage.getItem("usuarioActivo"));

    if (!sesionAdmin) {
        alert("Debes iniciar sesión para acceder");
        window.location.href = "login.html";
    }
    else if (sesionAdmin.rol !== "admin") {
        alert("No tienes permiso para acceder a esta página");
        window.location.href = "progreso.html";
    }

}

