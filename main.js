const form = document.getElementById('form-campos');
const mensagem = document.getElementById('success-message');
const errormensagem = document.getElementById('error-message');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const valorA = (document.getElementById('campo-a').value);
    const valorB = (document.getElementById('campo-b').value);

    if (valorB > valorA) {
        mensagem.textContent = "Formulário válido! O número B é maior que o número A.";
        
    } else {
        errormensagem.textContent = "Formulário inválido! O número B deve ser maior que o número A.";
        
    }
});