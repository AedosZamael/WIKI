document.addEventListener("DOMContentLoaded", function() {
    
    //Lógica para las pestañas
    const botones = document.querySelectorAll('.category-btn');
    const secciones = document.querySelectorAll('.content-section');

    botones.forEach(boton => {
        boton.addEventListener('click', function() {
            //Quitar 'active' de todos
            botones.forEach(b => b.classList.remove('active'));
            secciones.forEach(s => s.classList.remove('active'));

            //Activar el botón clickeado
            this.classList.add('active');

            //Mostrar la sección correspondiente
            const targetId = this.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    // Mostrar la pestaña de personajes por defecto
    if(botones.length > 0) {
        botones[0].click();
    }

    //Logica para dibujar circulos de las caracteristicas
    const elementosEstadisticas = document.querySelectorAll('.stat-valor');
    elementosEstadisticas.forEach(el => {
        const valor = parseFloat(el.getAttribute('data-valor'));
        const maximo = parseFloat(el.getAttribute('data-max'));
        if (!isNaN(valor) && !isNaN(maximo)) {
            el.innerHTML = generarCirculos(valor, maximo);
        }
    });
});

function generarCirculos(valor, maximo) {
    let html = '<div class="circle-row">';
    for (let i = 1; i <= maximo; i++) {
        if (valor >= i) {
            html += '<div class="circle" style="background-color: #171717;"></div>';
        } else if (valor > i - 1) {
            let porcentaje = (valor - (i - 1)) * 100;
            html += `<div class="circle" style="background: linear-gradient(to right, #171717 ${porcentaje}%, transparent ${porcentaje}%);"></div>`;
        } else {
            html += '<div class="circle"></div>';
        }
    }
    html += '</div>';
    return html;
}