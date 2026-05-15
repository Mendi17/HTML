function calculo() {
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);
    let op = document.getElementById("operacion").value;
    let resultado;

    if (op === "suma") {
        resultado = a + b;
    } else if (op === "resta") {
        resultado = a - b;
    } else if (op === "multiplicacion") {
        resultado = a * b;
    }

    document.getElementById("resultado2").textContent = "El resultado es: " + resultado;
}

function validar() {
    let usuario = document.getElementById("usuario").value;
    let contraseña = document.getElementById("contraseña").value;

    if (usuario === "admin" && contraseña === "1234") {
        window.location.href = "index.html";
    } else {
        alert("Usuario o contraseña incorrectos");
        document.getElementById("usuario").value = "";
        document.getElementById("contraseña").value = "";
    }
}

let mailGuardado = ""; 

function afiliar() {
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let dni = document.getElementById("dni").value;
    let mail = document.getElementById("mail").value;
    let plan = document.getElementById("plan").value;

    if (nombre === "" || apellido === "" || dni === "" || mail === "") {
        alert("Error: Debes completar todos los campos.");
    } else if (mail === mailGuardado) { 
        alert("pone bien el mail planero");
    } else {
        mailGuardado = mail;

        let mensaje = "¡Éxito! El cliente " + nombre + " " + apellido + " con DNI " + dni + " fue afiliado al plan " + plan + ".";
        
        document.getElementById("mensaje_resultado").textContent = mensaje;

        limpiarAfiliacion();
    }
}

function limpiarAfiliacion() {
    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("dni").value = "";
    document.getElementById("mail").value = "";
}

function cotizar() {
    let marca = document.getElementById("marca").value;
    let tipo = document.getElementById("tipo").value;
    let precio = "";

    if (marca === "Ford" && tipo === "Auto") {
        precio = "15.000.000";
    } else if (marca === "Ford" && tipo === "Camioneta") {
        precio = "28.000.000";
    } else if (marca === "Renault" && tipo === "Auto") {
        precio = "12.500.000";
    } else if (marca === "Renault" && tipo === "Camioneta") {
        precio = "22.000.000";
    }

    document.getElementById("resultado_cotizacion").textContent = "El precio estimado es: $" + precio;
}