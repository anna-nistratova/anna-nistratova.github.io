const content = {
  projects: ['Проекты', 'Здесь будут мои кейсы: задачи, поиски решений и дизайн в деталях. Раздел пока готовится.'],
  contacts: ['Контакты', 'Здесь появятся ссылки для связи. Контактные данные добавим на следующем этапе.'],
  education: ['Образование', 'Здесь расскажу о своём образовании, курсах и том, чему учусь сейчас. Раздел пока готовится.']
};
const dialog = document.querySelector('#detail');
document.querySelectorAll('[data-panel]').forEach(button => button.addEventListener('click', event => {
  event.preventDefault();
  if (button.dataset.panel === 'projects') { window.location.href = 'projects.html'; return; }
  const [title, description] = content[button.dataset.panel];
  dialog.querySelector('h2').textContent = title;
  dialog.querySelector('p').textContent = description;
  dialog.showModal();
}));
dialog.querySelectorAll('button').forEach(button => button.addEventListener('click', () => dialog.close()));
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
