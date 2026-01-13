// ================================
// LISTA DE PACIENTES (ARRAY)
// ================================
let pacientes = [];

// ================================
// FUNCIÓN EXPRESIVA PARA PROMEDIO
// ================================
const calcularPromedio = (lista) => {
  let suma = 0;

  for (let paciente of lista) {
    suma += paciente.peso;
  }

  return lista.length > 0 ? (suma / lista.length).toFixed(2) : 0;
};

// ================================
// EVENTO FORMULARIO
// ================================
document
  .getElementById("formPaciente")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // DICCIONARIO PACIENTE
    let paciente = {
      nombre: document.getElementById("nombre").value,
      edad: parseInt(document.getElementById("edad").value),
      peso: parseFloat(document.getElementById("peso").value),
      sexo: document.getElementById("sexo").value,
    };

    pacientes.push(paciente);
    actualizarTabla();
    this.reset();
  });

// ================================
// ACTUALIZAR TABLA Y PROMEDIO
// ================================
function actualizarTabla() {
  let tbody = document.getElementById("tablaPacientes");
  tbody.innerHTML = "";

  for (let p of pacientes) {
    tbody.innerHTML += `
      <tr>
        <td>${p.nombre}</td>
        <td>${p.edad}</td>
        <td>${p.peso}</td>
        <td>${p.sexo}</td>
      </tr>
    `;
  }

  let promedio = calcularPromedio(pacientes);
  document.getElementById("promedio").textContent = promedio;

  // Salida solicitada por el PDF
  console.log("Promedio de peso de pacientes: %d", promedio);
}
