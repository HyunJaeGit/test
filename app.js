(() => {
  const manuals = Array.isArray(window.MANUALS) ? window.MANUALS : [];
  const search = document.querySelector('#search');
  const list = document.querySelector('#manual-list');
  const categoriesEl = document.querySelector('#categories');
  const count = document.querySelector('#result-count');
  let activeCategory = '전체';

  const categories = ['전체', ...new Set(manuals.map(item => item.category).filter(Boolean))];
  categories.forEach(category => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `category${category === activeCategory ? ' active' : ''}`;
    button.textContent = category;
    button.addEventListener('click', () => {
      activeCategory = category;
      categoriesEl.querySelectorAll('button').forEach(node => node.classList.toggle('active', node.textContent === category));
      render();
    });
    categoriesEl.append(button);
  });

  function render() {
    const query = search.value.trim().toLocaleLowerCase('ko');
    const filtered = manuals.filter(item => {
      const matchesCategory = activeCategory === '전체' || item.category === activeCategory;
      const haystack = [item.title, item.description, item.category, ...(item.tags || [])].join(' ').toLocaleLowerCase('ko');
      return matchesCategory && haystack.includes(query);
    });
    count.textContent = filtered.length;
    list.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'empty';
      if (!manuals.length) {
        empty.innerHTML = '<strong>아직 등록된 매뉴얼이 없습니다</strong><p><code>manuals.js</code>에 제목과 Google Drive 공유 주소를 추가하면<br>이곳에서 검색하고 PDF를 열 수 있어요.</p>';
      } else {
        empty.innerHTML = '<strong>검색 결과가 없습니다</strong><p>검색어를 바꾸거나 다른 주제를 선택해 보세요.</p>';
      }
      list.append(empty);
      return;
    }
    filtered.forEach(item => {
      const card = document.createElement('a');
      card.className = 'manual-card';
      card.href = item.url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      const icon = document.createElement('span');
      icon.className = 'file-icon';
      icon.textContent = item.format || '파일';
      const body = document.createElement('span');
      body.className = 'card-body';
      const title = document.createElement('span');
      title.className = 'card-title';
      title.textContent = item.title;
      const description = document.createElement('span');
      description.className = 'card-description';
      description.textContent = item.description || '';
      const meta = document.createElement('span');
      meta.className = 'card-meta';
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = item.category || '기타';
      meta.append(tag);
      if (item.updated) {
        const updated = document.createElement('span');
        updated.textContent = `파일 수정 ${item.updated}`;
        meta.append(updated);
      }
      body.append(title, description, meta);
      const arrow = document.createElement('span');
      arrow.className = 'open-arrow';
      arrow.textContent = '↗';
      card.append(icon, body, arrow);
      list.append(card);
    });
  }

  search.addEventListener('input', render);
  const noticeDialog = document.querySelector('#notice-dialog');
  document.querySelector('#open-notice').addEventListener('click', () => noticeDialog.showModal());
  document.querySelector('#close-notice').addEventListener('click', () => noticeDialog.close());
  noticeDialog.addEventListener('click', event => {
    if (event.target === noticeDialog) noticeDialog.close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    }
  });
  render();
})();
