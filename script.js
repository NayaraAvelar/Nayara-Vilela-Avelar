//Aguarda o carregamento completo do DOM antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    //1. Controle do menu responsivo (mobile)
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('ativo');
    });

    //Fecha o menu mobile automaticamente ao clicar em um link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('ativo');
        });
    });

    //2. Alternância de tema (claro/escuro)
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');

        //Atualiza o texto do botão conforme o tema ativo
        if (body.classList.contains('dark-theme')) {
            themeToggle.textContent = 'Tema Claro';
        }
        else {
            themeToggle.textContent = 'Tema Escuro';
        }
    });

    //3. Validação e simulação de envio do formulário
    const formContato = document.getElementById('form-contato');
    const feedback = document.getElementById('feedback-mensagem');
    formContato.addEventListener('submit', (event) => {

        //Impede o recarregamento padrão da página ao enviar o formulário
        event.preventDefault();

        //Captura os valores digitados removendo espaços extras nas pontas
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        //Expressão regular para validar formato de email (ex.: usuario@dominio.com)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        //Verifica se algum campo está vazio
        if (nome === '' || email === '' || mensagem === '') {
            exibirFeedback('Por favor, preencha todos os campos obrigatórios.', 'erro');
            return;
        }

        //Verifica se o email é válido
            if (!emailRegex.test(email)) {
            exibirFeedback('Por favor, insira um endereço de e-mail válido (ex.: usuario@dominio.com).', 'erro');
            return;
        }

        //Simulação de envio bem-sucedido
        exibirFeedback('Mensagem enviada com sucesso! Obrigada pelo contato, ' + nome + '.', 'sucesso');

        //Limpa os campos do formulário
        formContato.reset();
    });

    //Função auxiliar para mostrar mensagens visuais na tela
    function exibirFeedback(texto, tipo) {
        feedback.textContent = texto;
        feedback.className = `feedback ${tipo}`; //Aplica a classe 'sucesso' ou 'erro'
    }
});
       