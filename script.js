// Частицы
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 15 + 's';
        p.style.animationDuration = (Math.random() * 10 + 10) + 's';
        container.appendChild(p);
    }
}

// Плохие слова
const badWords = [
    'бля','блять','блядь','сука','суки','хуй','хуи','хуя','хуйня','хуёво',
    'пизда','пиздец','пизд','ебать','ебал','ебут','ёб','ёбан','ебан','ебнут',
    'долбоеб','долбоёб','мудак','мудила','гандон','гондон','шлюха','шалава',
    'проститутка','whore','bitch','fuck','shit','asshole','dick','cunt',
    'nigger','faggot','slut','bastard','damn'
];

function filterBadWords(text) {
    let filtered = text;
    badWords.forEach(word => {
        const regex = new RegExp(word, 'gi');
        filtered = filtered.replace(regex, '*'.repeat(word.length));
    });
    return filtered;
}

// Звёзды
const stars = document.querySelectorAll('.star');
const ratingValue = document.getElementById('ratingValue');
const ratingText = document.getElementById('ratingText');
const labels = ['Выберите оценку','Ужасно','Плохо','Нормально','Хорошо','Отлично!'];

stars.forEach(star => {
    star.addEventListener('mouseenter', () => highlightStars(parseInt(star.dataset.value)));
    star.addEventListener('mouseleave', () => highlightStars(parseInt(ratingValue.value)));
    star.addEventListener('click', () => {
        const v = parseInt(star.dataset.value);
        ratingValue.value = v;
        highlightStars(v);
        ratingText.textContent = labels[v];
        ratingText.style.color = '#ffd700';
    });
});

function highlightStars(count) {
    stars.forEach(s => {
        s.classList.toggle('active', parseInt(s.dataset.value) <= count);
    });
}

// Счётчик символов
const reviewText = document.getElementById('reviewText');
const charCount = document.getElementById('charCount');
reviewText.addEventListener('input', () => {
    charCount.textContent = reviewText.value.length + ' / 300';
    charCount.style.color = reviewText.value.length >= 300 ? '#e94560' : 'rgba(255,255,255,0.5)';
});

// Отзывы
const reviewsList = document.getElementById('reviewsList');

function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem('eliteReviews')) || [];
    displayReviews(reviews);
}

function displayReviews(reviews) {
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<div class="review-empty">Пока нет отзывов. Будьте первым! ⭐</div>';
        return;
    }
    reviewsList.innerHTML = [...reviews].reverse().map(r => 
        <div class="review-card">
            <div class="review-header">
                <span class="review-name">${escapeHtml(r.name)}</span>
                <span class="review-date">${r.date}</span>
            </div>
            <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
            <p class="review-text">${escapeHtml(r.text)}</p>
        </div>
    ).join('');
}

function escapeHtml(text) {
    const d = document.createElement('div');
    d.textContent = text;
    return d.innerHTML;
}

function saveReview(name, rating, text) {
    const reviews = JSON.parse(localStorage.getItem('eliteReviews')) || [];
    const now = new Date();
    reviews.push({
        name, rating, text,
        date: now.toLocaleDateString('ru-RU') + ' ' + now.toLocaleTimeString('ru-RU', {hour:'2-digit', minute:'2-digit'})
    });
    localStorage.setItem('eliteReviews', JSON.stringify(reviews));
    return reviews;
}

// Отправка
document.getElementById('reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reviewerName');
    const text = document.getElementById('reviewText');
    const rating = parseInt(ratingValue.value);
    
    if (!name.value.trim()) { alert('Введите имя!'); return; }
    if (rating === 0) { alert('Поставьте оценку!'); return; }
    if (!text.value.trim()) { alert('Напишите отзыв!'); return; }
    
    const reviews = saveReview(filterBadWords(name.value.trim()), rating, filterBadWords(text.value.trim()));
    displayReviews(reviews);
    
    name.value = ''; text.value = ''; ratingValue.value = '0';
    highlightStars(0); ratingText.textContent = 'Выберите оценку'; ratingText.style.color = '';
    charCount.textContent = '0 / 300';
    
    // Уведомление
    const n = document.createElement('div');
    n.style.cssText = 'position:fixed;top:20px;right:20px;background:linear-gradient(135deg,#e94560,#ff6b6b);color:#fff;padding:16px 24px;border-radius:12px;font-weight:600;z-index:10000;animation:slideIn 0.3s ease;box-shadow:0 10px 30px rgba(233,69,96,0.3)';
    n.textContent = 'Отзыв добавлен! Спасибо! ⭐';
    document.body.appendChild(n);
    setTimeout(() => { n.style.animation = 'slideOut 0.3s ease'; setTimeout(() => n.remove(), 300); }, 3000);
});

// Стили для анимации уведомления
const s = document.createElement('style');
s.textContent = '@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes slideOut{from{transform:translateX(0);opacity:1}to{transform:translateX(100%);opacity:0}}';
document.head.appendChild(s);

// Запуск
document.addEventListener('DOMContentLoaded', () => { createParticles(); loadReviews(); });
