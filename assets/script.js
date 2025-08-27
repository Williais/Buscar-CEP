
function mudarTela() {

    const formCEP = document.getElementById('BuscarCEP');
    const formEndereco = document.getElementById('BuscarEndereco');

    const btnMostrarCEP = document.getElementById('btnMostrarCEP');
    const btnMostrarEndereco = document.getElementById('btnMostrarEndereco');

    btnMostrarCEP.addEventListener('click', () => {
        formEndereco.classList.add('escondido');
        formCEP.classList.remove('escondido');
    })

    btnMostrarEndereco.addEventListener('click', () => {
       formCEP.classList.add('escondido');
       formEndereco.classList.remove('escondido');
    })
}

mudarTela();