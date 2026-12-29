/* Certificates: constellation, compact grid, slide-over details.
   The data is read from the certificate cards in index.html. */
(() => {
  const CATS = {
    'AI & Cloud': ['#d99a00', ['fundamentals-of-ai', 'cloud-computing', 'google-cloud-ai', 'intro-ai', 'apply-ai-at-work', 'openai-api', 'google-cloud-ai-dec', 'devops-aws']],
    'Design': ['#e0559a', ['developing-designs-ui', 'developing-designs-ux']],
    'Development': ['#1fa9b8', ['copilot-prompt', 'ml-python']],
    'Data': ['#7c6cf0', ['data-analytics', 'databricks']]
  };
  // Topics taken from the course titles. Edit to match what you actually learned.
  const TOPICS = {
    'fundamentals-of-ai': ['Artificial intelligence'], 'intro-ai': ['Artificial intelligence'], 'cloud-computing': ['Cloud computing'],
    'google-cloud-ai': ['Google Cloud', 'AI'], 'google-cloud-ai-dec': ['Google Cloud', 'AI'], 'devops-aws': ['DevOps', 'AWS'],
    'openai-api': ['OpenAI API'], 'apply-ai-at-work': ['Applied AI'], 'developing-designs-ui': ['User interface design'],
    'developing-designs-ux': ['User experience design'], 'copilot-prompt': ['Prompt engineering', 'GitHub Copilot'],
    'ml-python': ['Machine learning', 'Python'], 'data-analytics': ['Data analytics'], 'databricks': ['Databricks', 'Data engineering']
  };
  const root = document.querySelector('#certs'), map = root.querySelector('.grid');
  const make = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids);
    return n;
  };
  const dialog = make('dialog');
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  root.append(dialog);

  const found = [...map.querySelectorAll('.cert')];
  const cards = [];
  Object.entries(CATS).forEach(([cat, [color, ids]]) => ids.forEach(id => {
    const el = found.find(c => c.querySelector('[data-cert]').dataset.cert === id);
    if (!el) return;
    cards.push({ el, id, cat, color });
  }));
  // Cards added later without a category still appear, under AI & Cloud.
  found.filter(el => !cards.some(c => c.el === el)).forEach(el =>
    cards.push({ el, id: el.querySelector('[data-cert]').dataset.cert, cat: 'AI & Cloud', color: CATS['AI & Cloud'][0] }));

  cards.forEach(card => {
    const { el, id, color } = card;
    const title = el.querySelector('h3').textContent, date = el.querySelector('small').textContent;
    const info = el.querySelector('p').textContent;
    const issuer = info.split(' — ')[0];
    const code = (info.match(/(?:Code|Credential ID): (\w+)/) || [])[1] || 'Not listed';
    const pdf = el.querySelector('a').getAttribute('href'), img = el.querySelector('img').getAttribute('src');
    const button = make('button', { type: 'button' },
      make('img', { src: img, alt: '', loading: 'lazy' }), make('b', { textContent: title }), make('span', { textContent: `${issuer}, ${date.toLowerCase().replace(/^./, c => c.toUpperCase())}` }));
    button.setAttribute('aria-haspopup', 'dialog');
    el.classList.remove('rv');
    el.style.setProperty('--c', color);
    el.replaceChildren(button);
    map.append(el);

    button.onclick = () => {
      const close = make('button', { className: 'btn s', textContent: 'Close', onclick: () => dialog.close() });
      const list = make('dl');
      [['Issuer', issuer], ['Date earned', date], ['Credential ID', code]].forEach(([k, v]) =>
        list.append(make('dt', { textContent: k }), make('dd', { textContent: v })));
      const tags = make('div', { className: 'tags' }, ...(TOPICS[id] || []).map(t => make('i', { textContent: t })));
      const link = (textContent, href) => make('a', { className: 'btn s', textContent, href, target: '_blank', rel: 'noopener' });
      const actions = make('div', { className: 'btns' }, link('View certificate', pdf));
      // Optional, set on the <article> in index.html: data-verify="https://..." and data-project="#projects|Project name"
      if (el.dataset.verify) actions.append(link('Verify credential', el.dataset.verify));
      dialog.style.setProperty('--c', color);
      dialog.replaceChildren(close, make('img', { src: img, alt: `${title} certificate` }), make('h3', { textContent: title }), list, tags);
      if (el.dataset.project) {
        const [href, name] = el.dataset.project.split('|');
        dialog.append(make('p', {}, 'Where I used this: ', make('a', { href, textContent: name, onclick: () => dialog.close() })));
      }
      dialog.append(actions);
      dialog.showModal();
    };

    el.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      Object.entries({ '--rx': `${(0.5 - y) * 9}deg`, '--ry': `${(x - 0.5) * 11}deg`, '--gx': `${x * 100}%`, '--gy': `${y * 100}%` })
        .forEach(([k, v]) => el.style.setProperty(k, v));
    });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); });
  });

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  map.prepend(svg);
  map.classList.add('map', 'sky');

  let filter = 'All', preview = '';
  function draw() {
    const focus = preview || filter;
    svg.replaceChildren(...Object.entries(CATS).map(([cat, [color]]) => {
      const points = cards.filter(c => c.cat === cat).map(c => `${c.el.offsetLeft + c.el.offsetWidth / 2} ${c.el.offsetTop + c.el.offsetHeight / 2}`);
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', points.length > 1 ? 'M' + points.join(' L') : '');
      path.style.setProperty('--c', color);
      if (focus !== 'All' && focus !== cat) path.style.opacity = '.08';
      return path;
    }));
  }
  function paint() {
    const focus = preview || filter;
    cards.forEach(c => c.el.classList.toggle('dim', focus !== 'All' && c.cat !== focus));
    draw();
  }

  const pill = (textContent, on, group) => {
    const b = make('button', { type: 'button', className: 'btn s', textContent });
    b.setAttribute('aria-pressed', on);
    b.addEventListener('click', () => [...group.children].forEach(x => x.setAttribute('aria-pressed', x === b)));
    group.append(b);
    return b;
  };
  const filters = make('div'), views = make('div', { className: 'views' });
  ['All', ...Object.keys(CATS)].forEach(name => {
    const b = pill(name, name === 'All', filters);
    b.addEventListener('click', () => { filter = name; preview = ''; paint(); });
    b.addEventListener('mouseenter', () => { if (name !== 'All' && !map.classList.contains('compact')) { preview = name; paint(); } });
    b.addEventListener('mouseleave', () => { preview = ''; paint(); });
  });
  ['Constellation', 'Compact grid'].forEach((name, i) => pill(name, i === 0, views).addEventListener('click', () => {
    map.classList.toggle('compact', i === 1);
    map.classList.toggle('sky', i === 0);
    draw();
  }));
  map.before(make('div', { className: 'cbar' }, filters, views));
  new ResizeObserver(draw).observe(map);
  paint();
})();
