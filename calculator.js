// variables
let historial = '';
let operacion = '';
let resultado = '';

function actualizarDisplay() {
    document.getElementById('display').value = operacion;

}

function agregarNumero(numero) {
    operacion += numero;
    actualizarDisplay();
}

function agregarOperador(op) {
    operacion += ' ' + op + ' ';
    actualizarDisplay();
}
function calcular() {
    try { 
        resultado = eval(operacion);

        historial += operacion + ' = ' + resultado + '<br>';
        document.getElementById('historial').innerHTML = historial;
       

        operacion = resultado.toString(); 
        actualizarDisplay();
    } catch (error) {
        operacion = 'Error';
        actualizarDisplay();
    }
}

function borrar() {
    operacion = '';
    actualizarDisplay();
}

document.querySelector('button[type="button"][value="="]').addEventListener('click', calcular);

document.querySelector('button[type="button"][value="C"]').addEventListener('click', borrar);