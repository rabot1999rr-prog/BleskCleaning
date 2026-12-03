// Быстрая подстановка номера заказчика в международном формате без «+».
const WHATSAPP_PHONE = "79841231268";

const money = value => `${Math.round(value).toLocaleString('ru-RU')} ₽`;

document.addEventListener('DOMContentLoaded', () => {
  const area = document.querySelector('#area');
  const range = document.querySelector('#area-range');
  const total = document.querySelector('#total');
  const time = document.querySelector('#time');
  let room = 'Квартира';
  let cleaning = 'Поддерживающая уборка';
  let roomFactor = 1;
  let pricePerMeter = 80;
  const roomFactors = { 'Квартира': 1, 'Частный дом': 1.15, 'Офис': 1.1 };

  function calculate() {
    if (!area || !range) return;
    const square = Math.min(200, Math.max(20, Number(area.value) || 20));
    area.value = square;
    range.value = square;
    let extrasTotal = 0;
    document.querySelectorAll('.extras input:checked').forEach(input => {
      const windowCount = document.querySelector('#window-count');
      extrasTotal += Number(input.dataset.cost) * (input.id === 'windows' ? Number(windowCount?.value || 0) : 1);
    });
    if (total) total.textContent = money(square * pricePerMeter * roomFactor + extrasTotal);
    if (time) {
      const lower = Math.max(2, Math.ceil(square / 20));
      time.textContent = `${lower}–${lower + 2} часов`;
    }
  }

  range?.addEventListener('input', () => { if (area) area.value = range.value; calculate(); });
  area?.addEventListener('input', calculate);

  document.querySelectorAll('.room button').forEach(button => button.addEventListener('click', () => {
    document.querySelector('.room .active')?.classList.remove('active');
    button.classList.add('active');
    room = button.dataset.room;
    roomFactor = roomFactors[room] || 1;
    calculate();
  }));

  document.querySelectorAll('.clean-types button').forEach(button => button.addEventListener('click', () => {
    document.querySelector('.clean-types .active')?.classList.remove('active');
    button.classList.add('active');
    pricePerMeter = Number(button.dataset.price);
    cleaning = button.dataset.clean;
    calculate();
  }));

  document.querySelectorAll('.extras input').forEach(input => input.addEventListener('change', () => {
    if (input.id === 'windows') {
      const windowCount = document.querySelector('#window-count');
      if (windowCount) windowCount.disabled = !input.checked;
    }
    calculate();
  }));
  document.querySelector('#window-count')?.addEventListener('change', calculate);

  document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => {
    document.querySelector('.tab-nav .active')?.classList.remove('active');
    button.classList.add('active');
    document.querySelector('.tab.active')?.classList.remove('active');
    document.querySelector(`#${button.dataset.tab}`)?.classList.add('active');
  }));

  document.querySelectorAll('.accordion details').forEach(detail => detail.addEventListener('toggle', () => {
    if (detail.open) document.querySelectorAll('.accordion details').forEach(other => {
      if (other !== detail) other.open = false;
    });
  }));

  function whatsappUrl(message) { return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`; }
  document.querySelectorAll('[data-wa]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    window.open(whatsappUrl('Здравствуйте! Хочу заказать уборку в Якутске.'), '_blank');
  }));

  document.querySelector('#send')?.addEventListener('click', () => {
    const windowCount = document.querySelector('#window-count');
    const selected = [...document.querySelectorAll('.extras input:checked')].map(input =>
      input.dataset.name + (input.id === 'windows' ? ` (${windowCount?.value || 0} шт.)` : '')
    );
    const message = `Здравствуйте! Хочу заказать уборку в Якутске.\n\nПомещение: ${room}\nВид уборки: ${cleaning}\nПлощадь: ${area?.value || 20} м²\nДополнительно: ${selected.length ? selected.join(', ') : 'нет'}\nИтоговая стоимость: ${total?.textContent || 'уточню'}\nКонтакт: ${document.querySelector('#contact')?.value || 'уточню в переписке'}`;
    window.open(whatsappUrl(message), '_blank');
  });

  document.querySelector('.menu-toggle')?.addEventListener('click', () => {
    const nav = document.querySelector('nav');
    if (!nav) return;
    nav.style.display = nav.style.display === 'flex' ? '' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '76px';
    nav.style.right = '14px';
    nav.style.padding = '18px';
    nav.style.background = '#fff';
    nav.style.boxShadow = '0 10px 30px #0002';
  });

  calculate();
});