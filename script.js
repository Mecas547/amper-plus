// 1. Увеличение скриншотов по клику
const imgModal = document.getElementById('imgModal');
const imgModalContent = document.getElementById('imgModalContent');

document.querySelectorAll('.zoomable').forEach(img => {
  img.addEventListener('click', () => {
    imgModalContent.src = img.src;
    imgModal.style.display = 'flex';
  });
});

imgModal.addEventListener('click', () => {
  imgModal.style.display = 'none';
});

// 2. Окно «Условия использования»
const termsModal = document.getElementById('termsModal');
document.getElementById('openTerms').addEventListener('click', (e) => {
  e.preventDefault();
  termsModal.style.display = 'flex';
});
document.getElementById('closeTerms').addEventListener('click', () => {
  termsModal.style.display = 'none';
});
termsModal.addEventListener('click', (e) => {
  if (e.target === termsModal) termsModal.style.display = 'none';
});

// Закрытие модальных окон по клавише Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    imgModal.style.display = 'none';
    termsModal.style.display = 'none';
  }
});

// 3. Отправка формы в Telegram
const BOT_TOKEN = 'ВСТАВЬТЕ_ТОКЕН_БОТА';
const CHAT_ID = 'ВСТАВЬТЕ_ВАШ_CHAT_ID';
const TG_USERNAME = 'ВАШ_НИК_В_TELEGRAM';

document.getElementById('tgForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const name = document.getElementById('userName').value.trim() || 'Анонимный мастер';
  const idea = document.getElementById('userIdea').value.trim();
  const status = document.getElementById('formStatus');
  const btn = document.getElementById('submitBtn');

  if (!idea) return;

  // Если бот не настроен — открываем личный чат с готовым текстом
  if (BOT_TOKEN === 'ВСТАВЬТЕ_ТОКЕН_БОТА') {
    const text = encodeURIComponent(`Идея по Amperplus от ${name}:\n${idea}`);
    window.open(`https://t.me{TG_USERNAME}?text=${text}`, '_blank');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Отправка...';

  const message = `⚡ *Новая идея для Amperplus*\n\n👤 *Имя:* ${name}\n💬 *Сообщение:*\n${idea}`;

  try {
    const res = await fetch(`https://telegram.org{BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: 'Markdown'
      })
    });

    if (res.ok) {
      status.style.display = 'block';
      status.style.color = '#4ade80';
      status.textContent = 'Спасибо! Сообщение отправлено разработчику.';
      this.reset();
    } else {
      throw new Error('Ошибка отправки');
    }
  } catch (err) {
    status.style.display = 'block';
    status.style.color = '#f87171';
    status.textContent = 'Не удалось отправить. Напишите напрямую в Telegram по ссылке ниже.';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Отправить в Telegram';
  }
});
