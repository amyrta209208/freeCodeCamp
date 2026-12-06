(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  };

  // Placeholder halls: replace with the real locations.
  const halls = [
    { name: 'Location A1', city: 'City A', address: 'Example Street 1', types: ['Lift', 'Wash', 'Pit'] },
    { name: 'Location A2', city: 'City A', address: 'Example Street 2', types: ['Lift', 'Wash'] },
    { name: 'Location B1', city: 'City B', address: 'Example Street 3', types: ['Drive-through', 'Wash'] },
    { name: 'Location B2', city: 'City B', address: 'Example Street 4', types: ['Lift', 'Jack'] },
    { name: 'Location C1', city: 'City C', address: 'Example Street 5', types: ['Lift', 'Wash', 'Pit'] },
    { name: 'Location D1', city: 'City D', address: 'Example Street 6', types: ['Wash'] }
  ];
  const cities = [...new Set(halls.map((h) => h.city))];

  const equipment = [
    ['Scissor lifts', '3500 kg', 'M4 20V9m16 11V9M3 9h18M8 9V6h8v3'],
    ['Pressure washer', 'Hot water', 'M3 12h10l3-3h4M13 12v6M3 12v4'],
    ['Foam sprayer', 'Pre-wash foam', 'M8 21h8V9H8zM10 9V5h4M14 5l3-2'],
    ['Brushes', 'Soft and hard', 'M6 3h12v6H6zM9 9v12M15 9v12M12 9v12'],
    ['Dryer', 'Blower', 'M4 12h10a4 4 0 1 0-4-4M4 16h12a3 3 0 1 1-3 3'],
    ['Hand tools', 'Full set', 'M14 7l3-3 3 3-3 3M4 20l9-9'],
    ['Sockets', 'Metric set', 'M8 3h8v6H8zM10 9v12h4V9'],
    ['Torque wrench', 'For wheels', 'M3 21l12-12M15 9a4 4 0 1 0 0-.1'],
    ['Impact wrench', 'Air powered', 'M4 8h12v6H4zM16 10h4M8 14v6h4v-6'],
    ['Compressor', 'Air for tyres', 'M5 8h14v10H5zM8 18v2M16 18v2M9 12h6'],
    ['Heated wash space', 'All year', 'M12 3v10a4 4 0 1 0 0 .1M9 6h1M9 9h1'],
    ['Jack and pit', 'In pit halls', 'M3 8h18M5 8v4h14V8M9 12v8h6v-8']
  ];

  // Stats
  $('#hallCount').textContent = String(halls.length);
  $('#hallEyebrow').textContent = `${halls.length} halls in ${cities.length} cities`;

  // City selects
  const opts = cities.map((c) => `<option>${esc(c)}</option>`).join('');
  $('#qCity').innerHTML = opts;
  $('#bHall').innerHTML = halls.map((h) => `<option>${esc(h.name)}, ${esc(h.city)}</option>`).join('');

  // Hall cards + city filter
  let city = 'All';
  const scene = '<svg viewBox="0 0 300 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M20 130V55L150 20l130 35v75z" fill="#2E2A6B"/><rect x="80" y="62" width="140" height="68" fill="#12124f"/><g fill="#C8D6E8" opacity=".8"><rect x="80" y="62" width="140" height="6"/><rect x="80" y="71" width="140" height="6"/></g><path d="M110 112c4-14 16-19 30-19h26c14 0 24 8 30 19z" fill="#7FD8D8" opacity=".85"/><circle cx="125" cy="114" r="8" fill="#191970"/><circle cx="180" cy="114" r="8" fill="#191970"/></svg>';
  const renderChips = () => {
    const all = ['All', ...cities];
    $('#cityChips').innerHTML = all.map((c) => {
      const n = c === 'All' ? halls.length : halls.filter((h) => h.city === c).length;
      return `<button class="chip" type="button" data-city="${esc(c)}" aria-pressed="${c === city}">${esc(c)} (${n})</button>`;
    }).join('');
  };
  const renderHalls = () => {
    const list = city === 'All' ? halls : halls.filter((h) => h.city === city);
    $('#hallGrid').innerHTML = list.map((h, i) => `
      <article class="hall">
        <div class="pic">${scene}<span class="open">Open 24/7</span></div>
        <div class="body">
          <h3>${esc(h.name)}</h3>
          <p class="muted">${esc(h.address)}, ${esc(h.city)}</p>
          <div class="types">${h.types.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="actions">
            <button class="btn" type="button" data-hall="${halls.indexOf(h)}">Book</button>
            <a class="btn dark" href="location.html">Directions</a>
          </div>
        </div>
      </article>`).join('');
  };
  $('#cityChips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-city]');
    if (!b) return;
    city = b.dataset.city;
    renderChips();
    renderHalls();
  });
  $('#locate').addEventListener('click', () => {
    $('#locate').textContent = 'Location search is added in the real site';
  });
  renderChips();
  renderHalls();

  // Equipment
  $('#equipGrid').innerHTML = equipment.map((e) =>
    `<div class="eq"><div class="ic"><svg viewBox="0 0 24 24"><path d="${e[2]}"/></svg></div><div><b>${esc(e[0])}</b><span>${esc(e[1])}</span></div></div>`
  ).join('');

  // Mobile menu
  const toggle = $('#menuToggle');
  const menu = $('#menu');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Booking card tabs
  const tabs = [[$('#tabFree'), $('#pFree')], [$('#tabPass'), $('#pPass')]];
  tabs.forEach(([tab]) => tab.addEventListener('click', () => {
    tabs.forEach(([t, p]) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      p.hidden = !on;
    });
  }));

  // Booking dialog (demo)
  const dialog = $('#booking');
  const times = ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
  let picked = null;
  const takenFor = (seed) => {
    let s = 0;
    for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) % 2147483647;
    return new Set(times.filter((_, i) => ((s >> i) & 3) === 0));
  };
  const renderSlots = () => {
    const taken = takenFor($('#bHall').value + $('#bType').value + $('#bDate').value);
    $('#slots').innerHTML = times.map((t) =>
      `<button type="button" class="slot${picked === t ? ' on' : ''}" data-t="${t}" aria-pressed="${picked === t}" ${taken.has(t) ? 'disabled' : ''}>${t}</button>`
    ).join('');
  };
  $('#slots').addEventListener('click', (e) => {
    const b = e.target.closest('[data-t]');
    if (!b || b.disabled) return;
    picked = b.dataset.t;
    $('#confirm').disabled = false;
    renderSlots();
  });
  ['#bHall', '#bType', '#bDate'].forEach((id) => $(id).addEventListener('change', () => {
    picked = null;
    $('#confirm').disabled = true;
    renderSlots();
  }));

  const openBooking = ({ hall, type, date, cityName } = {}) => {
    picked = null;
    $('#confirm').disabled = true;
    $('#bStep').hidden = false;
    $('#dStep').hidden = true;
    const sel = $('#bHall');
    if (hall !== undefined) sel.selectedIndex = hall;
    else if (cityName) sel.selectedIndex = Math.max(0, halls.findIndex((h) => h.city === cityName));
    if (type) $('#bType').value = type;
    $('#bDate').min = today();
    $('#bDate').value = date || today();
    renderSlots();
    dialog.showModal();
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-book]');
    if (b) { openBooking(); return; }
    const h = e.target.closest('[data-hall]');
    if (h) openBooking({ hall: Number(h.dataset.hall) });
  });
  $('#qDate').min = today();
  $('#qDate').value = today();
  $('#pFree').addEventListener('submit', (e) => {
    e.preventDefault();
    openBooking({ cityName: $('#qCity').value, type: $('#qType').value, date: $('#qDate').value });
  });
  $('#confirm').addEventListener('click', () => {
    const pay = dialog.querySelector('input[name="pay"]:checked').value === 'pass' ? 'FLEX pass' : 'card';
    $('#dText').textContent = `${$('#bHall').value}, ${$('#bType').value}, ${$('#bDate').value} at ${picked}. Paid by ${pay}. Your door code:`;
    $('#dCode').textContent = String(1000 + Math.floor(Math.random() * 9000));
    $('#bStep').hidden = true;
    $('#dStep').hidden = false;
  });

  // First-timer quiz (demo)
  $('#quiz').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const right = (f.get('q1') === 'b') + (f.get('q2') === 'a') + (f.get('q3') === 'a');
    const out = $('#quizResult');
    if (right === 3) out.innerHTML = 'All correct. Your discount code: <span class="code">FIRST15</span> (demo code)';
    else out.textContent = `${right} of 3 correct. Watch the video and try again.`;
  });
})();
