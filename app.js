const PHONE = '966508924889';
const WA = 'https://wa.me/' + PHONE;

document.querySelectorAll('[data-call]').forEach(a => {
  a.href = 'tel:+' + PHONE;
});

document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = WA + '?text=' + encodeURIComponent(
    a.dataset.wa ||
    'السلام عليكم، أريد الاستفسار عن خدمات سطحة نقليات القنفذة.'
  );
});

// Scroll animations
const obs = ('IntersectionObserver' in window)
  ? new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

document.querySelectorAll('.reveal').forEach(e => {
  if (obs) obs.observe(e);
  else e.classList.add('visible');
});

// WhatsApp quotation form
const form = document.querySelector('#quote');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const d = new FormData(form);
    const en = document.documentElement.lang === 'en';

    const labels = en
      ? ['Service', 'Vehicle', 'Pickup', 'Destination', 'Notes']
      : ['الخدمة', 'نوع السيارة', 'موقع الاستلام', 'الوجهة', 'ملاحظات'];

    const values = ['service', 'car', 'from', 'to', 'notes']
      .map(k => String(d.get(k) || '—'));

    const msg = (
      en
        ? 'Hello, I would like a transport quote.'
        : 'السلام عليكم، أود طلب عرض سعر للنقل.'
    ) + '\n' + labels.map(
      (l, i) => l + ': ' + values[i]
    ).join('\n');

    window.open(
      WA + '?text=' + encodeURIComponent(msg),
      '_blank',
      'noopener,noreferrer'
    );
  });
}

