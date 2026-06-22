//DimGym
document.addEventListener('DOMContentLoaded', function() {
//Кнопки Купить абонемен
    const buy = document.querySelectorAll('.card .price button');
    buy.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // чтобы не срабатывал клик по карточке
            const card = this.closest('.card');
            const title = card.querySelector('h3')?.innerText || 'тренировка';
            const price = card.querySelector('.price')?.innerText || 'цена';
            alert(`Вы выбрали абонемент "${title}" за ${price.replace('Купить абонемент', '').trim()}. Спасибо за покупку!`);
        });
    });
//Кнопка Начать тренироваться!
    const hero = document.querySelector('.hero a');
    if (hero) {
        hero.addEventListener('click', function(e) {
            e.preventDefault();
           
            const cards = document.querySelector('.cards');
            if (cards) {
                cards.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
//Ссылки Подробнее
    const reclamaLinks = document.querySelectorAll('.reclamka a');
    reclamaLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const parent = this.closest('.reclamka');
            const title = parent.querySelector('h3')?.innerText || 'подробнее';
            alert(`Подробнее о "${title}": скоро мы добавим полную информацию на эту страницу. Оставайся с нами!`);
        });
    });
    console.log('DimGym — интерактивность включена!');
});
//register
function register() {
            var name = document.getElementById('name').value;
            var email = document.getElementById('email').value;
            var password = document.getElementById('password').value;

            if (name == '' || email == '' || password == '') {
                alert('Заполните все поля');
                return;
            }

            if (password.length < 6) {
                alert('Пароль должен быть минимум 6 символов');
                return;
            }

            alert('Аккаунт создан! Добро пожаловать, ' + name + '!');
            window.location.href = 'DimGym.html';
        }
//login
function login() {
            var email = document.getElementById('email').value;
            var password = document.getElementById('password').value;

            if (email == '' || password == '') {
                alert('Заполните все поля');
                return;
            }

            alert('Добро пожаловать!');
            window.location.href = 'DimGym.html';
        }