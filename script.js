
let contador = 0;

const display = document.getElementById('display');

const botonIncrementar = document.getElementById('incrementar');

const botonDecrementar = document.getElementById('decrementar');

const botonReset = document.getElementById('reset');

const botonCaptura = document.getElementById('captura');

// Actualizar display

function actualizarDisplay() {

    display.textContent = contador;

    display.classList.add('animacion-cambio');

    setTimeout(() => display.classList.remove('animacion-cambio'), 300);

}

// Eventos botones

botonIncrementar.addEventListener('click', () => { contador++; actualizarDisplay(); });

botonDecrementar.addEventListener('click', () => { contador--; actualizarDisplay(); });

botonReset.addEventListener('click', () => { contador = 0; actualizarDisplay(); });

// Editar manualmente (div contenteditable)

display.addEventListener('input', () => {

    contador = parseInt(display.textContent) || 0;

    actualizarDisplay();

});

// Switch tema

const temaSwitch = document.getElementById('temaSwitch');

const iconoTema = document.getElementById('iconoTema');

let temaOscuro = false;

temaSwitch.addEventListener('click', () => {

    temaOscuro = !temaOscuro;

    document.body.classList.toggle('tema-oscuro', temaOscuro);

    iconoTema.textContent = temaOscuro ? '🌞' : '🌙';

});

// Captura pantalla

botonCaptura.addEventListener('click', async () => {

    try {

        const canvas = await html2canvas(document.querySelector(".contador-container"), {

            backgroundColor: null,

            scale: 2,

            useCORS: true

        });

        canvas.toBlob(function(blob) {

            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');

            a.href = url;

            a.download = `contador-${new Date().toISOString().slice(0,10)}.png`;

            document.body.appendChild(a);

            a.click();

            document.body.removeChild(a);

            URL.revokeObjectURL(url);

        }, 'image/png');

    } catch (err) {

        alert("No se pudo capturar 😢");

    }

});

// Inicializar

actualizarDisplay();