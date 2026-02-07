// Seleccionar elementos
var diametroInput = document.getElementById("diametro");
var botonCalcular = document.getElementById("calcular");
var resultado = document.getElementById("resultado");

// Asignar evento al botón
botonCalcular.addEventListener("click", function() {
    var diametro = parseFloat(diametroInput.value);

    // Validar el diámetro usando condicionales
    if (isNaN(diametro)) {
        resultado.innerHTML = "¡Error! Debes ingresar un número.";
    } else if (diametro <= 0) {
        resultado.innerHTML = "Por favor, ingrese un diámetro mayor que 0.";
    } else {
        // Cálculo del área (necesario matemáticamente)
        var radio = diametro / 2;
        var area = Math.PI * radio * radio;

        resultado.innerHTML = "El valor del área para la circunferencia de diámetro " + diametro + " es igual a " + area.toFixed(2);
    }
});