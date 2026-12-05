
// ==========================================
// NAVEGACIÓN DEL PANEL ADMINISTRATIVO
// ==========================================

const botonesMenu = document.querySelectorAll(
    ".menu-item:not(:disabled)"
);

const secciones = document.querySelectorAll(".seccion");

botonesMenu.forEach(function (boton) {

    boton.addEventListener("click", function () {

        const seccionSeleccionada = boton.dataset.seccion;

        botonesMenu.forEach(function (item) {
            item.classList.remove("activo");
        });

        secciones.forEach(function (seccion) {
            seccion.classList.remove("activa");
        });

        boton.classList.add("activo");

        document.getElementById(seccionSeleccionada)
            .classList.add("activa");

    });

});


// ==========================================
// CERRAR SESIÓN
// ==========================================

const cerrarSesion = document.getElementById("cerrarSesion");

cerrarSesion.addEventListener("click", function () {

    const confirmar = confirm(
        "¿Estás seguro de que deseas cerrar sesión?"
    );

    if (confirmar) {

        sessionStorage.removeItem("sesionActiva");
        sessionStorage.removeItem("usuario");
        sessionStorage.removeItem("rol");

        window.location.replace("index.html");

    }

});


// ==========================================
// ELEMENTOS DEL FORMULARIO
// ==========================================

const modalCertificado =
    document.getElementById("modalCertificado");

const nuevoCertificado =
    document.getElementById("nuevoCertificado");

const cerrarModal =
    document.getElementById("cerrarModal");

const cancelarCertificado =
    document.getElementById("cancelarCertificado");

const formCertificado =
    document.getElementById("formCertificado");

const errorCertificado =
    document.getElementById("errorCertificado");

const buscarCertificado =
    document.getElementById("buscarCertificado");

const tablaCertificados =
    document.getElementById("tablaCertificados");


// Identificador del certificado que se está editando

let idEdicion = null;


// ==========================================
// ALMACENAMIENTO DE CERTIFICADOS
// ==========================================

let certificados = JSON.parse(
    localStorage.getItem("certificados") || "[]"
);


function guardarCertificados() {

    localStorage.setItem(
        "certificados",
        JSON.stringify(certificados)
    );

}


function actualizarContadores() {

    document.getElementById("totalCertificados")
        .textContent = certificados.length;

}


// ==========================================
// ABRIR FORMULARIO DE NUEVO CERTIFICADO
// ==========================================

nuevoCertificado.addEventListener("click", function () {

    idEdicion = null;

    formCertificado.reset();

    errorCertificado.textContent = "";

    document.getElementById("tituloModal").textContent =
        "Nuevo certificado";

    formCertificado.querySelector(
        'button[type="submit"]'
    ).textContent = "Guardar certificado";

    modalCertificado.classList.add("abierto");

});


// ==========================================
// CERRAR VENTANA MODAL
// ==========================================

function cerrarVentanaCertificado() {

    modalCertificado.classList.remove("abierto");

    formCertificado.reset();

    errorCertificado.textContent = "";

    idEdicion = null;

}


cerrarModal.addEventListener(
    "click",
    cerrarVentanaCertificado
);


cancelarCertificado.addEventListener(
    "click",
    cerrarVentanaCertificado
);


modalCertificado.addEventListener("click", function (event) {

    if (event.target === modalCertificado) {

        cerrarVentanaCertificado();

    }

});


// ==========================================
// REGISTRAR O ACTUALIZAR CERTIFICADOS
// ==========================================

formCertificado.addEventListener("submit", function (event) {

    event.preventDefault();

    errorCertificado.textContent = "";

    const codigo = document.getElementById(
        "codigoCertificado"
    ).value.trim().toUpperCase();

    const nombre = document.getElementById(
        "nombreCertificado"
    ).value.trim();

    const tipo = document.getElementById(
        "tipoCertificado"
    ).value;

    const plantilla = document.getElementById(
        "plantillaCertificado"
    ).value;

    const descripcion = document.getElementById(
        "descripcionCertificado"
    ).value.trim();

    const estado = document.getElementById(
        "estadoCertificado"
    ).value;


    // Validar campos obligatorios

    if (!codigo || !nombre || !tipo) {

        errorCertificado.textContent =
            "Completa todos los campos obligatorios.";

        return;

    }


    // Validar códigos duplicados

    const duplicado = certificados.some(function (certificado) {

        return certificado.codigo === codigo &&
            certificado.id !== idEdicion;

    });


    if (duplicado) {

        errorCertificado.textContent =
            "Ya existe un certificado con ese código.";

        return;

    }


    // Crear respaldo antes de modificar

    const respaldo = [...certificados];

    let mensaje;


    // Verificar si estamos registrando o editando

    if (idEdicion === null) {

        // Registrar un certificado nuevo

        const certificado = {

            id: Date.now(),
            codigo: codigo,
            nombre: nombre,
            tipo: tipo,
            plantilla: plantilla,
            descripcion: descripcion,
            estado: estado

        };

        certificados.push(certificado);

        mensaje = "Certificado registrado correctamente.";

    } else {

        // Actualizar certificado existente

        const indice = certificados.findIndex(function (item) {

            return item.id === idEdicion;

        });


        if (indice === -1) {

            errorCertificado.textContent =
                "No se encontró el certificado.";

            return;

        }


        certificados[indice] = {

            ...certificados[indice],
            codigo: codigo,
            nombre: nombre,
            tipo: tipo,
            plantilla: plantilla,
            descripcion: descripcion,
            estado: estado

        };

        mensaje = "Certificado actualizado correctamente.";

    }


    // Guardar información

    try {

        guardarCertificados();

    } catch (error) {

        certificados = respaldo;

        errorCertificado.textContent =
            "No fue posible guardar la información.";

        console.error(error);

        return;

    }


    // Actualizar interfaz

    buscarCertificado.value = "";

    mostrarCertificados();

    actualizarContadores();

    cerrarVentanaCertificado();

    alert(mensaje);

});


// ==========================================
// MOSTRAR CERTIFICADOS EN LA TABLA
// ==========================================

function mostrarCertificados(lista = certificados) {

    tablaCertificados.innerHTML = "";


    // Verificar si existen registros

    if (lista.length === 0) {

        tablaCertificados.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center;">
                    ${certificados.length === 0
                        ? "No hay certificados registrados."
                        : "No se encontraron resultados."}
                </td>
            </tr>
        `;

        return;

    }


    // Recorrer certificados

    lista.forEach(function (certificado) {

        const fila = document.createElement("tr");

        const datos = [

            certificado.codigo,
            certificado.nombre,
            certificado.tipo,
            certificado.plantilla || "Sin asignar"

        ];


        datos.forEach(function (dato) {

            const celda = fila.insertCell();

            celda.textContent = dato;

        });


        // Mostrar estado

        const celdaEstado = fila.insertCell();

        const estado = document.createElement("span");

        estado.className = certificado.estado === "Activo"
            ? "estado-activo"
            : "estado-inactivo";

        estado.textContent = certificado.estado;

        celdaEstado.appendChild(estado);


        // Mostrar botones

        const acciones = fila.insertCell();

        acciones.innerHTML = `
            <button class="btn-editar"
                data-id="${certificado.id}">
                Editar
            </button>

            <button class="btn-estado"
                data-id="${certificado.id}">
                ${certificado.estado === "Activo"
                    ? "Desactivar"
                    : "Activar"}
            </button>
        `;


        tablaCertificados.appendChild(fila);

    });

}


// ==========================================
// EDITAR CERTIFICADO
// ==========================================

function editarCertificado(id) {

    const certificado = certificados.find(function (item) {

        return item.id === id;

    });


    if (!certificado) {

        alert("No se encontró el certificado.");

        return;

    }


    idEdicion = id;

    errorCertificado.textContent = "";


    // Cargar información en el formulario

    document.getElementById("codigoCertificado").value =
        certificado.codigo;

    document.getElementById("nombreCertificado").value =
        certificado.nombre;

    document.getElementById("tipoCertificado").value =
        certificado.tipo;

    document.getElementById("plantillaCertificado").value =
        certificado.plantilla;

    document.getElementById("descripcionCertificado").value =
        certificado.descripcion;

    document.getElementById("estadoCertificado").value =
        certificado.estado;


    // Cambiar título y botón

    document.getElementById("tituloModal").textContent =
        "Editar certificado";

    formCertificado.querySelector(
        'button[type="submit"]'
    ).textContent = "Guardar cambios";


    // Abrir ventana

    modalCertificado.classList.add("abierto");

}


// ==========================================
// ACTIVAR O DESACTIVAR CERTIFICADO
// ==========================================

function cambiarEstado(id) {

    const certificado = certificados.find(function (item) {

        return item.id === id;

    });


    if (!certificado) {

        alert("No se encontró el certificado.");

        return;

    }


    const accion = certificado.estado === "Activo"
        ? "desactivar"
        : "activar";


    const confirmar = confirm(
        `¿Deseas ${accion} el documento "${certificado.nombre}"?`
    );


    if (!confirmar) {

        return;

    }


    const estadoAnterior = certificado.estado;


    certificado.estado = certificado.estado === "Activo"
        ? "Inactivo"
        : "Activo";


    try {

        guardarCertificados();

    } catch (error) {

        certificado.estado = estadoAnterior;

        alert("No fue posible actualizar el estado.");

        console.error(error);

        return;

    }


    filtrarCertificados();

    actualizarContadores();

    alert("Estado actualizado correctamente.");

}


// ==========================================
// EVENTOS DE LOS BOTONES DE LA TABLA
// ==========================================

tablaCertificados.addEventListener("click", function (event) {

    const boton = event.target.closest("button");

    if (!boton) {

        return;

    }


    const id = Number(boton.dataset.id);


    if (boton.classList.contains("btn-editar")) {

        editarCertificado(id);

    }


    if (boton.classList.contains("btn-estado")) {

        cambiarEstado(id);

    }

});



// ==========================================
// BUSCADOR DE CERTIFICADOS
// ==========================================

function normalizarTexto(texto) {

    return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

}

function filtrarCertificados() {

    const busqueda = normalizarTexto(
        buscarCertificado.value.trim()
    );

    const resultados = certificados.filter(function (item) {

        // Mostrar todos si el buscador está vacío
        if (busqueda === "") {
            return true;
        }

        // Filtrar por estado exacto
        if (busqueda === "activo" || busqueda === "inactivo") {
            return normalizarTexto(item.estado) === busqueda;
        }

        // Filtrar por los demás campos
        return (
            normalizarTexto(item.codigo).includes(busqueda) ||
            normalizarTexto(item.nombre).includes(busqueda) ||
            normalizarTexto(item.tipo).includes(busqueda) ||
            normalizarTexto(item.plantilla).includes(busqueda)
        );

    });

    mostrarCertificados(resultados);

}


// Activar el buscador al escribir
buscarCertificado.addEventListener(
    "input",
    filtrarCertificados
);


// ==========================================
// CARGAR INFORMACIÓN AL INICIAR
// ==========================================

mostrarCertificados();

actualizarContadores();



// ==========================================
// VENTANA MODAL DE PLANTILLAS
// ==========================================

const modalPlantilla =
    document.getElementById("modalPlantilla");

const nuevaPlantilla =
    document.getElementById("nuevaPlantilla");

const cerrarModalPlantilla =
    document.getElementById("cerrarModalPlantilla");

const cancelarPlantilla =
    document.getElementById("cancelarPlantilla");

const formPlantilla =
    document.getElementById("formPlantilla");

const errorPlantilla =
    document.getElementById("errorPlantilla");

const archivoPlantilla =
    document.getElementById("archivoPlantilla");

const nombreArchivoPlantilla =
    document.getElementById("nombreArchivoPlantilla");


// Abrir formulario de nueva plantilla

nuevaPlantilla.addEventListener("click", function () {

    formPlantilla.reset();

    errorPlantilla.textContent = "";

    nombreArchivoPlantilla.textContent = "";

    document.getElementById("tituloModalPlantilla")
        .textContent = "Nueva plantilla";

    modalPlantilla.classList.add("abierto");

});


// Función para cerrar el formulario

function cerrarVentanaPlantilla() {

    modalPlantilla.classList.remove("abierto");

    formPlantilla.reset();

    errorPlantilla.textContent = "";

    nombreArchivoPlantilla.textContent = "";

}


// Cerrar con la X

cerrarModalPlantilla.addEventListener(
    "click",
    cerrarVentanaPlantilla
);


// Cerrar con el botón Cancelar

cancelarPlantilla.addEventListener(
    "click",
    cerrarVentanaPlantilla
);


// Cerrar al hacer clic fuera del formulario

modalPlantilla.addEventListener("click", function (event) {

    if (event.target === modalPlantilla) {

        cerrarVentanaPlantilla();

    }

});


// Mostrar y validar el archivo seleccionado

archivoPlantilla.addEventListener("change", function () {

    errorPlantilla.textContent = "";

    nombreArchivoPlantilla.textContent = "";

    const archivo = archivoPlantilla.files[0];

    if (!archivo) {
        return;
    }

    const extension = archivo.name
        .split(".").pop().toLowerCase();

    // Validar formato

    if (extension !== "pdf" && extension !== "docx") {

        errorPlantilla.textContent =
            "Solo se permiten archivos PDF y DOCX.";

        archivoPlantilla.value = "";

        return;

    }

    // Validar tamaño máximo de 5 MB

    if (archivo.size > 5 * 1024 * 1024) {

        errorPlantilla.textContent =
            "El archivo no puede superar los 5 MB.";

        archivoPlantilla.value = "";

        return;

    }

    nombreArchivoPlantilla.textContent =
        "Archivo seleccionado: " + archivo.name;

});



// ==========================================
// BASE DE DATOS DE PLANTILLAS - INDEXEDDB
// ==========================================

let dbPlantillas;

let plantillas = [];

let idEdicionPlantilla = null;

const solicitudDB = indexedDB.open(
    "ACE_UNPA_Plantillas", 1
);


// Crear base de datos

solicitudDB.onupgradeneeded = function (event) {

    const db = event.target.result;

    if (!db.objectStoreNames.contains("plantillas")) {

        db.createObjectStore("plantillas", {
            keyPath: "id"
        });

    }

};


// Conectar con la base de datos

solicitudDB.onsuccess = function (event) {

    dbPlantillas = event.target.result;

    cargarPlantillas();

};


solicitudDB.onerror = function () {

    alert("No se pudo abrir la base de datos de plantillas.");

};


// ==========================================
// CARGAR PLANTILLAS REGISTRADAS
// ==========================================

function cargarPlantillas() {

    const transaccion = dbPlantillas.transaction(
        ["plantillas"], "readonly"
    );

    const almacen = transaccion.objectStore("plantillas");

    const solicitud = almacen.getAll();

    solicitud.onsuccess = function () {

        plantillas = solicitud.result;

        mostrarPlantillas();

        actualizarSelectorPlantillas();

        document.getElementById("totalPlantillas")
            .textContent = plantillas.length;

    };

}


// ==========================================
// GUARDAR PLANTILLAS
// ==========================================

function guardarPlantillaDB(plantilla) {

    return new Promise(function (resolve, reject) {

        const transaccion = dbPlantillas.transaction(
            ["plantillas"], "readwrite"
        );

        const almacen =
            transaccion.objectStore("plantillas");

        almacen.put(plantilla);

        transaccion.oncomplete = function () {
            resolve();
        };

        transaccion.onerror = function () {
            reject(transaccion.error);
        };

        transaccion.onabort = function () {
            reject(transaccion.error);
        };

    });

}


// ==========================================
// REGISTRAR O ACTUALIZAR PLANTILLA
// ==========================================

formPlantilla.addEventListener("submit", async function (event) {

    event.preventDefault();

    errorPlantilla.textContent = "";

    if (!dbPlantillas) {

        errorPlantilla.textContent =
            "La base de datos todavía no está disponible.";

        return;

    }

    const codigo = document.getElementById(
        "codigoPlantilla"
    ).value.trim().toUpperCase();

    const nombre = document.getElementById(
        "nombrePlantilla"
    ).value.trim();

    const descripcion = document.getElementById(
        "descripcionPlantilla"
    ).value.trim();

    const estado = document.getElementById(
        "estadoPlantilla"
    ).value;

    const archivo = archivoPlantilla.files[0];


    // Validar campos obligatorios

    if (!codigo || !nombre) {

        errorPlantilla.textContent =
            "Completa todos los campos obligatorios.";

        return;

    }


    // Validar códigos duplicados

    const duplicado = plantillas.some(function (item) {

        return item.codigo === codigo &&
            item.id !== idEdicionPlantilla;

    });


    if (duplicado) {

        errorPlantilla.textContent =
            "Ya existe una plantilla con ese código.";

        return;

    }


    const anterior = plantillas.find(function (item) {

        return item.id === idEdicionPlantilla;

    });


    // Verificar archivo obligatorio

    if (!archivo && !anterior) {

        errorPlantilla.textContent =
            "Debes seleccionar un archivo.";

        return;

    }


    // Validar archivo seleccionado

    if (archivo) {

        const extension = archivo.name
            .split(".").pop().toLowerCase();

        if (!["pdf", "docx"].includes(extension)) {

            errorPlantilla.textContent =
                "Solo se permiten archivos PDF y DOCX.";

            return;

        }

        if (archivo.size > 5 * 1024 * 1024) {

            errorPlantilla.textContent =
                "El archivo no puede superar los 5 MB.";

            return;

        }

    }


    // Crear objeto plantilla

    const plantilla = {

        id: idEdicionPlantilla === null
            ? Date.now()
            : idEdicionPlantilla,

        codigo: codigo,

        nombre: nombre,

        descripcion: descripcion,

        estado: estado,

        archivo: archivo || anterior.archivo,

        nombreArchivo: archivo
            ? archivo.name
            : anterior.nombreArchivo

    };


    const mensaje = idEdicionPlantilla === null
        ? "Plantilla registrada correctamente."
        : "Plantilla actualizada correctamente.";


    const botonGuardar = formPlantilla.querySelector(
        'button[type="submit"]'
    );

    botonGuardar.disabled = true;


    // Guardar información

    try {

        await guardarPlantillaDB(plantilla);

        cargarPlantillas();

        cerrarVentanaPlantilla();

        idEdicionPlantilla = null;

        alert(mensaje);

    } catch (error) {

        errorPlantilla.textContent =
            "No fue posible guardar la plantilla.";

        console.error(error);

    } finally {

        botonGuardar.disabled = false;

    }

});


// ==========================================
// MOSTRAR PLANTILLAS
// ==========================================

function mostrarPlantillas() {

    const lista = document.getElementById("listaPlantillas");

    lista.innerHTML = "";


    if (plantillas.length === 0) {

        lista.textContent =
            "No hay plantillas registradas.";

        return;

    }


    plantillas.forEach(function (plantilla) {

        const tarjeta = document.createElement("div");

        tarjeta.className = "tarjeta-plantilla";


        tarjeta.innerHTML = `
            <div class="icono-plantilla">📄</div>

            <h3 class="nombre-plantilla"></h3>

            <p class="codigo-plantilla"></p>

            <p class="archivo-plantilla"></p>

            <p class="descripcion-plantilla"></p>

            <span class="estado-plantilla"></span>

            <div class="acciones-plantilla">

                <button class="btn-visualizar">
                    Visualizar / Descargar
                </button>

                <button class="btn-editar">
                    Editar
                </button>

                <button class="btn-estado">
                    Cambiar estado
                </button>

            </div>
        `;


        tarjeta.querySelector(".nombre-plantilla")
            .textContent = plantilla.nombre;

        tarjeta.querySelector(".codigo-plantilla")
            .textContent = "Código: " + plantilla.codigo;

        tarjeta.querySelector(".archivo-plantilla")
            .textContent = plantilla.nombreArchivo;

        tarjeta.querySelector(".descripcion-plantilla")
            .textContent = plantilla.descripcion ||
                "Sin descripción";


        const estado = tarjeta.querySelector(
            ".estado-plantilla"
        );

        estado.textContent = plantilla.estado;

        estado.className += plantilla.estado === "Activo"
            ? " estado-activo"
            : " estado-inactivo";


        // Botón visualizar

        tarjeta.querySelector(".btn-visualizar")
            .addEventListener("click", function () {

                visualizarPlantilla(plantilla.id);

            });


        // Botón editar

        tarjeta.querySelector(".btn-editar")
            .addEventListener("click", function () {

                editarPlantilla(plantilla.id);

            });


        // Botón cambiar estado

        const botonEstado = tarjeta.querySelector(
            ".btn-estado"
        );

        botonEstado.textContent =
            plantilla.estado === "Activo"
                ? "Desactivar"
                : "Activar";

        botonEstado.addEventListener("click", function () {

            cambiarEstadoPlantilla(plantilla.id);

        });


        lista.appendChild(tarjeta);

    });

}


// ==========================================
// VISUALIZAR O DESCARGAR ARCHIVOS
// ==========================================

function visualizarPlantilla(id) {

    const plantilla = plantillas.find(function (item) {

        return item.id === id;

    });

    if (!plantilla) {
        return;
    }

    const esPDF = plantilla.nombreArchivo
        .toLowerCase().endsWith(".pdf");

    const archivo = esPDF
        ? new Blob([plantilla.archivo], {
            type: "application/pdf"
        })
        : plantilla.archivo;

    const url = URL.createObjectURL(archivo);


    // Visualizar PDF en otra pestaña

    if (esPDF) {

        const ventana = window.open(url, "_blank");

        if (!ventana) {

            descargarArchivo();

        }

    } else {

        // Descargar documentos Word

        descargarArchivo();

    }


    function descargarArchivo() {

        const enlace = document.createElement("a");

        enlace.href = url;

        enlace.download = plantilla.nombreArchivo;

        document.body.appendChild(enlace);

        enlace.click();

        enlace.remove();

    }


    setTimeout(function () {

        URL.revokeObjectURL(url);

    }, 60000);

}


// ==========================================
// EDITAR PLANTILLA
// ==========================================

function editarPlantilla(id) {

    const plantilla = plantillas.find(function (item) {

        return item.id === id;

    });

    if (!plantilla) {
        return;
    }

    idEdicionPlantilla = id;

    formPlantilla.reset();

    errorPlantilla.textContent = "";


    document.getElementById("codigoPlantilla").value =
        plantilla.codigo;

    document.getElementById("nombrePlantilla").value =
        plantilla.nombre;

    document.getElementById("descripcionPlantilla").value =
        plantilla.descripcion;

    document.getElementById("estadoPlantilla").value =
        plantilla.estado;


    // Conservar el archivo si no se selecciona otro

    archivoPlantilla.required = false;

    nombreArchivoPlantilla.textContent =
        "Archivo actual: " + plantilla.nombreArchivo;


    document.getElementById("tituloModalPlantilla")
        .textContent = "Editar plantilla";


    formPlantilla.querySelector(
        'button[type="submit"]'
    ).textContent = "Guardar cambios";


    modalPlantilla.classList.add("abierto");

}


// Restablecer formulario para nuevos registros

nuevaPlantilla.addEventListener("click", function () {

    idEdicionPlantilla = null;

    archivoPlantilla.required = true;

    formPlantilla.querySelector(
        'button[type="submit"]'
    ).textContent = "Guardar plantilla";

});


// ==========================================
// ACTIVAR Y DESACTIVAR PLANTILLAS
// ==========================================

async function cambiarEstadoPlantilla(id) {

    const plantilla = plantillas.find(function (item) {

        return item.id === id;

    });

    if (!plantilla) {
        return;
    }

    const accion = plantilla.estado === "Activo"
        ? "desactivar"
        : "activar";


    const confirmar = confirm(
        `¿Deseas ${accion} la plantilla "${plantilla.nombre}"?`
    );

    if (!confirmar) {
        return;
    }


    const actualizada = {

        ...plantilla,

        estado: plantilla.estado === "Activo"
            ? "Inactivo"
            : "Activo"

    };


    try {

        await guardarPlantillaDB(actualizada);

        cargarPlantillas();

        alert("Estado actualizado correctamente.");

    } catch (error) {

        alert("No fue posible actualizar el estado.");

        console.error(error);

    }

}


// ==========================================
// CONECTAR PLANTILLAS CON CERTIFICADOS
// ==========================================

function actualizarSelectorPlantillas() {

    const selector = document.getElementById(
        "plantillaCertificado"
    );

    const valorAnterior = selector.value;

    selector.innerHTML = "";


    const opcionVacia = document.createElement("option");

    opcionVacia.value = "";

    opcionVacia.textContent = "Sin plantilla asignada";

    selector.appendChild(opcionVacia);


    plantillas.forEach(function (plantilla) {

        const opcion = document.createElement("option");

        opcion.value = plantilla.codigo;

        opcion.textContent = plantilla.nombre +
            (plantilla.estado === "Inactivo"
                ? " (Inactiva)"
                : "");

        opcion.disabled = plantilla.estado === "Inactivo";

        selector.appendChild(opcion);

    });

    selector.value = valorAnterior;

}



// ==========================================
// GESTIÓN DE REQUISITOS
// ==========================================

const modalRequisito =
    document.getElementById("modalRequisito");

const nuevoRequisito =
    document.getElementById("nuevoRequisito");

const formRequisito =
    document.getElementById("formRequisito");

const errorRequisito =
    document.getElementById("errorRequisito");

const certificadoRequisito =
    document.getElementById("certificadoRequisito");


let idEdicionRequisito = null;

let requisitos = JSON.parse(
    localStorage.getItem("requisitos") || "[]"
);


// ==========================================
// ALMACENAR REQUISITOS
// ==========================================

function guardarRequisitos() {

    localStorage.setItem(
        "requisitos",
        JSON.stringify(requisitos)
    );

}


// ==========================================
// CARGAR CERTIFICADOS EN EL SELECTOR
// ==========================================

function cargarCertificadosRequisito(idActual = "") {

    certificadoRequisito.innerHTML = "";

    const opcionVacia = document.createElement("option");

    opcionVacia.value = "";
    opcionVacia.textContent = "Seleccionar certificado";

    certificadoRequisito.appendChild(opcionVacia);

    certificados.forEach(function (certificado) {

        const opcion = document.createElement("option");

        opcion.value = certificado.id;

        opcion.textContent = certificado.nombre;

        if (certificado.estado === "Inactivo") {

            opcion.textContent += " (Inactivo)";

            opcion.disabled =
                String(certificado.id) !== String(idActual);

        }

        certificadoRequisito.appendChild(opcion);

    });

    certificadoRequisito.value = String(idActual);

}


// ==========================================
// ABRIR FORMULARIO
// ==========================================

nuevoRequisito.addEventListener("click", function () {

    idEdicionRequisito = null;

    formRequisito.reset();

    errorRequisito.textContent = "";

    cargarCertificadosRequisito();

    document.getElementById("tituloModalRequisito")
        .textContent = "Nuevo requisito";

    formRequisito.querySelector(
        'button[type="submit"]'
    ).textContent = "Guardar requisito";

    modalRequisito.classList.add("abierto");

});


// ==========================================
// CERRAR FORMULARIO
// ==========================================

function cerrarVentanaRequisito() {

    modalRequisito.classList.remove("abierto");

    formRequisito.reset();

    errorRequisito.textContent = "";

    idEdicionRequisito = null;

}


document.getElementById("cerrarModalRequisito")
    .addEventListener("click", cerrarVentanaRequisito);


document.getElementById("cancelarRequisito")
    .addEventListener("click", cerrarVentanaRequisito);


modalRequisito.addEventListener("click", function (event) {

    if (event.target === modalRequisito) {

        cerrarVentanaRequisito();

    }

});


// ==========================================
// REGISTRAR O EDITAR REQUISITOS
// ==========================================

formRequisito.addEventListener("submit", function (event) {

    event.preventDefault();

    errorRequisito.textContent = "";

    const codigo = document.getElementById(
        "codigoRequisito"
    ).value.trim().toUpperCase();

    const nombre = document.getElementById(
        "nombreRequisito"
    ).value.trim();

    const certificadoId = Number(
        certificadoRequisito.value
    );

    const tipo = document.getElementById(
        "tipoRequisito"
    ).value;

    const descripcion = document.getElementById(
        "descripcionRequisito"
    ).value.trim();

    const obligatorio = document.getElementById(
        "obligatorioRequisito"
    ).checked;

    const estado = document.getElementById(
        "estadoRequisito"
    ).value;


    // Validar campos obligatorios

    if (!codigo || !nombre || !certificadoId || !tipo) {

        errorRequisito.textContent =
            "Completa todos los campos obligatorios.";

        return;

    }


    // Validar certificado asociado

    const certificadoExiste = certificados.some(
        item => item.id === certificadoId
    );

    if (!certificadoExiste) {

        errorRequisito.textContent =
            "Selecciona un certificado válido.";

        return;

    }


    // Validar códigos duplicados

    const duplicado = requisitos.some(function (item) {

        return item.codigo === codigo &&
            item.id !== idEdicionRequisito;

    });

    if (duplicado) {

        errorRequisito.textContent =
            "Ya existe un requisito con ese código.";

        return;

    }


    const respaldo = [...requisitos];

    const requisito = {

        id: idEdicionRequisito === null
            ? Date.now()
            : idEdicionRequisito,

        codigo: codigo,

        nombre: nombre,

        certificadoId: certificadoId,

        tipo: tipo,

        descripcion: descripcion,

        obligatorio: obligatorio,

        estado: estado

    };


    let mensaje;


    if (idEdicionRequisito === null) {

        requisitos.push(requisito);

        mensaje = "Requisito registrado correctamente.";

    } else {

        const indice = requisitos.findIndex(
            item => item.id === idEdicionRequisito
        );

        if (indice === -1) {

            errorRequisito.textContent =
                "No se encontró el requisito.";

            return;

        }

        requisitos[indice] = requisito;

        mensaje = "Requisito actualizado correctamente.";

    }


    try {

        guardarRequisitos();

    } catch (error) {

        requisitos = respaldo;

        errorRequisito.textContent =
            "No fue posible guardar el requisito.";

        console.error(error);

        return;

    }


    mostrarRequisitos();

    actualizarContadorRequisitos();

    cerrarVentanaRequisito();

    alert(mensaje);

});


// ==========================================
// MOSTRAR REQUISITOS
// ==========================================

function mostrarRequisitos() {

    const lista = document.getElementById(
        "listaRequisitos"
    );

    lista.innerHTML = "";


    if (requisitos.length === 0) {

        lista.textContent =
            "No hay requisitos registrados.";

        return;

    }


    requisitos.forEach(function (requisito) {

        const certificado = certificados.find(
            item => item.id === requisito.certificadoId
        );

        const tarjeta = document.createElement("div");

        tarjeta.className = "tarjeta-requisito";


        tarjeta.innerHTML = `
            <div class="icono-requisito">📋</div>

            <h3 class="nombre-requisito"></h3>

            <p class="codigo-requisito"></p>

            <p class="certificado-requisito"></p>

            <p class="tipo-requisito"></p>

            <p class="descripcion-requisito"></p>

            <div>
                <span class="obligatorio-requisito"></span>
            </div>

            <span class="estado-requisito"></span>

            <div class="acciones-requisito">

                <button class="btn-editar">
                    Editar
                </button>

                <button class="btn-estado">
                    Cambiar estado
                </button>

            </div>
        `;


        tarjeta.querySelector(".nombre-requisito")
            .textContent = requisito.nombre;

        tarjeta.querySelector(".codigo-requisito")
            .textContent = "Código: " + requisito.codigo;

        tarjeta.querySelector(".certificado-requisito")
            .textContent = "Certificado: " +
                (certificado
                    ? certificado.nombre
                    : "No disponible");

        tarjeta.querySelector(".tipo-requisito")
            .textContent = "Tipo: " + requisito.tipo;

        tarjeta.querySelector(".descripcion-requisito")
            .textContent = requisito.descripcion ||
                "Sin descripción";


        // Mostrar si es obligatorio

        const obligatorio = tarjeta.querySelector(
            ".obligatorio-requisito"
        );

        obligatorio.textContent = requisito.obligatorio
            ? "Obligatorio"
            : "Opcional";

        obligatorio.className = requisito.obligatorio
            ? "requisito-obligatorio"
            : "requisito-opcional";


        // Mostrar estado

        const estado = tarjeta.querySelector(
            ".estado-requisito"
        );

        estado.textContent = requisito.estado;

        estado.className = requisito.estado === "Activo"
            ? "estado-activo"
            : "estado-inactivo";


        // Botón editar

        tarjeta.querySelector(".btn-editar")
            .addEventListener("click", function () {

                editarRequisito(requisito.id);

            });


        // Botón activar o desactivar

        const botonEstado = tarjeta.querySelector(
            ".btn-estado"
        );

        botonEstado.textContent =
            requisito.estado === "Activo"
                ? "Desactivar"
                : "Activar";

        botonEstado.addEventListener("click", function () {

            cambiarEstadoRequisito(requisito.id);

        });


        lista.appendChild(tarjeta);

    });

}


// ==========================================
// EDITAR REQUISITO
// ==========================================

function editarRequisito(id) {

    const requisito = requisitos.find(
        item => item.id === id
    );

    if (!requisito) {
        return;
    }

    idEdicionRequisito = id;

    formRequisito.reset();

    errorRequisito.textContent = "";

    cargarCertificadosRequisito(
        requisito.certificadoId
    );


    document.getElementById("codigoRequisito").value =
        requisito.codigo;

    document.getElementById("nombreRequisito").value =
        requisito.nombre;

    document.getElementById("tipoRequisito").value =
        requisito.tipo;

    document.getElementById("descripcionRequisito").value =
        requisito.descripcion;

    document.getElementById("obligatorioRequisito").checked =
        requisito.obligatorio;

    document.getElementById("estadoRequisito").value =
        requisito.estado;


    document.getElementById("tituloModalRequisito")
        .textContent = "Editar requisito";

    formRequisito.querySelector(
        'button[type="submit"]'
    ).textContent = "Guardar cambios";

    modalRequisito.classList.add("abierto");

}


// ==========================================
// ACTIVAR Y DESACTIVAR REQUISITOS
// ==========================================

function cambiarEstadoRequisito(id) {

    const requisito = requisitos.find(
        item => item.id === id
    );

    if (!requisito) {
        return;
    }

    const accion = requisito.estado === "Activo"
        ? "desactivar"
        : "activar";

    const confirmar = confirm(
        `¿Deseas ${accion} el requisito "${requisito.nombre}"?`
    );

    if (!confirmar) {
        return;
    }

    const estadoAnterior = requisito.estado;

    requisito.estado = requisito.estado === "Activo"
        ? "Inactivo"
        : "Activo";


    try {

        guardarRequisitos();

    } catch (error) {

        requisito.estado = estadoAnterior;

        alert("No fue posible cambiar el estado.");

        console.error(error);

        return;

    }


    mostrarRequisitos();

    alert("Estado actualizado correctamente.");

}


// ==========================================
// ACTUALIZAR CONTADOR
// ==========================================

function actualizarContadorRequisitos() {

    document.getElementById("totalRequisitos")
        .textContent = requisitos.length;

}


// Actualizar listado al entrar a Requisitos

document.querySelector('[data-seccion="requisitos"]')
    .addEventListener("click", mostrarRequisitos);


// Cargar requisitos al iniciar

mostrarRequisitos();

actualizarContadorRequisitos();
