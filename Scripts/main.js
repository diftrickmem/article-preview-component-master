const shareButton = document.getElementById('shareButton');
const shareBlock = document.getElementById('shareBlock');
const authorBlock = document.getElementById('contentBlock');
const cardFooter = document.getElementById('cardFooter');

shareButton.addEventListener('click', () => {
    shareBlock.classList.toggle('hidden');

    // Додатково: зміна кольору кнопки при активному стані
    shareButton.classList.toggle('active-button');

    // Тільки для мобільних: ховаємо автора, коли відкриваємо share
    if (window.innerWidth < 768) {
        authorBlock.classList.toggle('hidden'); 
        cardFooter.classList.toggle('active-share');       
    }
});