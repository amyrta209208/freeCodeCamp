(() => {
  const $ = (sel) => document.querySelector(sel);
  const today = () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };

  // Mobile menu
  const toggle = $('#menuToggle');
  const menu = $('#menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // Booking demo
  const dialog = $('#booking');
  if (!dialog) return;
  const times = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];
  const taken = new Set(['09:00', '13:00', '14:00', '18:00']);
  let picked = null;

  const renderSlots = () => {
    const box = $('#slots');
    box.innerHTML = '';
    times.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot' + (picked === t ? ' on' : '');
      b.textContent = t;
      b.disabled = taken.has(t);
      b.setAttribute('aria-pressed', String(picked === t));
      b.addEventListener('click', () => {
        picked = t;
        $('#confirm').disabled = false;
        renderSlots();
      });
      box.appendChild(b);
    });
  };

  const openBooking = (type, date) => {
    picked = null;
    $('#confirm').disabled = true;
    $('#bookStep').hidden = false;
    $('#doneStep').hidden = true;
    if (type) $('#bType').value = type;
    $('#bDate').value = date || today();
    $('#bDate').min = today();
    renderSlots();
    dialog.showModal();
  };

  document.querySelectorAll('[data-book]').forEach((btn) =>
    btn.addEventListener('click', () => openBooking(btn.dataset.book))
  );

  const quick = $('#quickBook');
  if (quick) {
    $('#qDate').value = today();
    $('#qDate').min = today();
    quick.addEventListener('submit', (e) => {
      e.preventDefault();
      openBooking($('#qType').value, $('#qDate').value);
    });
  }

  $('#confirm').addEventListener('click', () => {
    const pay = dialog.querySelector('input[name="pay"]:checked').value;
    $('#doneText').textContent = `${$('#bType').value}, ${$('#bDate').value} at ${picked}, paid by ${pay === 'pass' ? 'FLEX pass' : 'card'}. Your door code:`;
    $('#doorCode').textContent = String(Math.floor(1000 + Math.random() * 9000));
    $('#bookStep').hidden = true;
    $('#doneStep').hidden = false;
  });

  const quizBtn = $('#quizBtn');
  if (quizBtn) quizBtn.addEventListener('click', () => {
    quizBtn.textContent = 'Quiz coming soon';
  });
})();
