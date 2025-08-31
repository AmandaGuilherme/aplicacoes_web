document.getElementById('ano').textContent = new Date().getFullYear();
const form = document.getElementById('contactForm');

form.addEventListener('submit', function (e) {
    // Alerta simples de sucesso apenas para exemplo
    const name = document.getElementById('name').value.trim();

    alert(`Obrigado, ${name}! Sua mensagem foi enviada com sucesso.`);
    // Limpar o formulário
    form.reset();
});
