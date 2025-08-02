const texto = `Capturando momentos que contam histórias.`; // Coloque o texto que quiser aqui
        const elemento = document.getElementById("digitando");
        let index = 0;

        function digitar() {
            if (index < texto.length) {
            elemento.innerHTML += texto.charAt(index);
            index++;
            setTimeout(digitar, 50); // velocidade da digitação
            }
        }

window.onload = digitar;

window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('retrato').focus();
});

const retrato = document.getElementById('retrato');
const casamento = document.getElementById('casamento');
const urbano = document.getElementById('urbano');

const addRetrato = document.querySelector('.retratos');
const addCasamento = document.querySelector('.casamentos');
const addUrbano = document.querySelector('.urbano-retro');

retrato.addEventListener('click', () => {
    addRetrato.classList.add('ativo');
    addCasamento.classList.remove('ativo');
    addUrbano.classList.remove('ativo');
});

casamento.addEventListener('click', () => {
    addCasamento.classList.add('ativo');
    addRetrato.classList.remove('ativo');
    addUrbano.classList.remove('ativo');
});

urbano.addEventListener('click', () => {
    addUrbano.classList.add('ativo');
    addCasamento.classList.remove('ativo');
    addRetrato.classList.remove('ativo');
});

const btnMenu = document.querySelector('.addMenu');
const menuLateral = document.querySelector('.menu-lateral');

// alternar classe 'ativo' quando clicar no botão
btnMenu.addEventListener('click', () => {
    menuLateral.classList.toggle('ativo');
});

document.querySelectorAll('.menu-lateral a').forEach(link => {
    link.addEventListener('click', () => {
        menuLateral.classList.remove('ativo');
    });
});