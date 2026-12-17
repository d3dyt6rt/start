(() => {
  const link = document.getElementById('docsify-dark-theme');
  if (!link) return;

  // Применяем сохранённую или системную тему сразу
  const saved = localStorage.getItem('docsify-theme');
  link.disabled = saved
    ? saved !== 'dark'
    : !matchMedia('(prefers-color-scheme: dark)').matches;

  // Добавляем стили кнопки
  const style = document.createElement('style');
  style.textContent = `
    .theme-btn {
      display: block;
      width: calc(100% - 40px);
      margin: 15px 20px;
      padding: 8px;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      background: var(--color-mono-1);
      color: var(--color-text);
      font: var(--font-size-s) inherit;
      cursor: pointer;
    }
    .theme-btn:hover { border-color: var(--theme-color); }
  `;
  document.head.appendChild(style);

  // Регистрируем плагин в Docsify
  window.$docsify = window.$docsify || {};
  window.$docsify.plugins = [
    ...(window.$docsify.plugins || []),
    hook => {
      hook.mounted(() => {
        const updateLabel = el => {
          el.textContent = link.disabled ? '🌙 Тёмная тема' : '☀️ Светлая тема';
        };

        const btn = Object.assign(document.createElement('button'), {
          className: 'theme-btn',
          type: 'button',
          onclick() {
            link.disabled = !link.disabled;
            localStorage.setItem('docsify-theme', link.disabled ? 'light' : 'dark');
            updateLabel(this);
          }
        });

        updateLabel(btn);
        document.querySelector('.sidebar')?.prepend(btn);
      });
    }
  ];
})();