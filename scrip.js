document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('Página');
    const sueldoInput = document.querySelector('input[name="Ingrese su Sueldo Mensual"]');
    const mesesInput = document.querySelector('input[name="Ingrese Cantidad de Meses Trabajados"]');
    const pagoSpan = document.querySelector('span');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const sueldoMensual = parseFloat(sueldoInput.value);
        const mesesTrabajados = parseInt(mesesInput.value);

        if (isNaN(sueldoMensual) || isNaN(mesesTrabajados) || mesesTrabajados < 0 || sueldoMensual < 0) {
            pagoSpan.textContent = 'Por favor, ingrese valores numéricos válidos.';
            return;
        }

        // Definimos los bonos
        const bonoPorAnio = 2000;
        const bonoPorMes = 100;
        const limiteBonoAnual = 10000;

        // Calculamos años completos y meses sobrantes
        const aniosCompletos = Math.floor(mesesTrabajados / 12);
        const mesesSobrantes = mesesTrabajados % 12;

        // Calculamos el aguinaldo por años completos, con un límite
        let aguinaldoAnual = aniosCompletos * bonoPorAnio;
        if (aguinaldoAnual > limiteBonoAnual) {
            aguinaldoAnual = limiteBonoAnual;
        }

        // Calculamos el aguinaldo por meses sobrantes
        const aguinaldoMensual = mesesSobrantes * bonoPorMes;

        // Calculamos el aguinaldo total
        const aguinaldoTotal = aguinaldoAnual + aguinaldoMensual;

        // Calculamos el total a pagar (sueldo + aguinaldo)
        const totalAPagar = sueldoMensual + aguinaldoTotal;

        // Mostramos el resultado en el <span>
        pagoSpan.innerHTML = `
            **Total por Aguinaldo**: $${aguinaldoTotal.toFixed(2)}<br>
            **Total a Pagar**: $${totalAPagar.toFixed(2)}
        `;
    });
});