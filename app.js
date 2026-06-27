const URL_EVENTOS = "http://localhost:8080/api/eventos";
const URL_PONENTES = "http://localhost:8080/api/ponentes";

document.addEventListener("DOMContentLoaded", () => {
    cargarPonentes();
    listarEventos();
});

async function cargarPonentes() {
    try {
        const respuesta = await fetch(URL_PONENTES);
        const ponentes = await respuesta.json();

        const selectPonente = document.getElementById("ponente");

        selectPonente.innerHTML = `
            <option value="">Seleccione un ponente</option>
        `;

        ponentes.forEach(ponente => {
            selectPonente.innerHTML += `
                <option value="${ponente.id}">
                    ${ponente.nombre} - ${ponente.especialidad}
                </option>
            `;
        });

    } catch (error) {
        console.error(error);
        alert("Error al cargar los ponentes.");
    }
}

async function guardarEvento() {
    const nombre = document.getElementById("nombre").value;
    const tipo = document.getElementById("tipo").value;
    const fecha = document.getElementById("fecha").value;
    const capacidad = document.getElementById("capacidad").value;
    const ponenteId = document.getElementById("ponente").value;

    if (!ponenteId) {
        alert("Debe seleccionar un ponente.");
        return;
    }

    const evento = {
        nombre: nombre,
        tipo: tipo,
        fecha: fecha,
        capacidad: parseInt(capacidad),
        ponente: {
            id: parseInt(ponenteId)
        }
    };

    try {
        const respuesta = await fetch(URL_EVENTOS, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(evento)
        });

        if (!respuesta.ok) {
            const error = await respuesta.json();
            console.error(error);
            alert("No se pudo registrar el evento. Revise los datos.");
            return;
        }

        alert("Evento registrado correctamente.");

        limpiarCampos();
        listarEventos();

    } catch (error) {
        console.error(error);
        alert("Error al registrar el evento.");
    }
}

async function listarEventos() {
    try {
        const respuesta = await fetch(URL_EVENTOS);
        const eventos = await respuesta.json();

        const tabla = document.getElementById("tablaEventos");
        tabla.innerHTML = "";

        eventos.forEach(evento => {
            tabla.innerHTML += `
                <tr>
                    <td>${evento.id}</td>
                    <td>${evento.nombre}</td>
                    <td>${evento.tipo}</td>
                    <td>${evento.fecha}</td>
                    <td>${evento.capacidad}</td>
                    <td>${evento.ponente ? evento.ponente.nombre : "Sin ponente"}</td>
                </tr>
            `;
        });

    } catch (error) {
        console.error(error);
        alert("Error al listar los eventos.");
    }
}

async function eliminarEventoPorId() {
    const id = document.getElementById("idEliminar").value;

    if (!id) {
        alert("Debe ingresar el id del evento.");
        return;
    }

    try {
        const respuesta = await fetch(`${URL_EVENTOS}/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            const error = await respuesta.json();
            console.error(error);
            alert("No se pudo eliminar el evento. Verifique el id.");
            return;
        }

        alert("Evento eliminado correctamente.");

        document.getElementById("idEliminar").value = "";
        listarEventos();

    } catch (error) {
        console.error(error);
        alert("Error al eliminar el evento.");
    }
}

function limpiarCampos() {
    document.getElementById("nombre").value = "";
    document.getElementById("tipo").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("capacidad").value = "";
    document.getElementById("ponente").value = "";
}