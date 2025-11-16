
// Verificador de número par con validación
function esPar(n) {
    if (typeof n !== "number") {
        throw new Error("El valor debe ser un número");
    }
    return n % 2 === 0;
}

module.exports = { esPar };

