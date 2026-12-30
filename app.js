(() => {
  const manuals = Array.isArray(window.MANUALS) ? window.MANUALS : [];
  const search = document.querySelector('#search');
  const list = document.querySelector('#manual-list');
  const categoriesEl = document.querySelector('#categories');
  const count = document.querySelector('#result-count');
  const noticeList = document.querySelector('#notice-list');
  const notices = Array.isArray(window.NOTICES) ? [...window.NOTICES] : [];
  let activeCategory = '전체';

  const noticeDialog = document.querySelector('#notice-dialog');
  const dialogCategory = document.querySelector('#notice-dialog-category');
  const dialogTitle = document.querySelector('#notice-dialog-title');
  const dialogAuthor = document.querySelector('#notice-dialog-author');
  const dialogDate = document.querySelector('#notice-dialog-date');
  const dialogBody = document.querySelector('#notice-dialog-body');

  notices.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  notices.forEach(notice => {
    const button = document.createElement('button');
    button.className = 'notice-item';
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'notice-dialog');
    const label = document.createElement('span');
    label.className = 'notice-label';
    label.textContent = notice.category;
    const copy = document.createElement('span');
    copy.className = 'notice-copy';
    const title = document.createElement('span');
    title.className = 'notice-post-title';
    title.textContent = notice.title;
    const summary = document.createElement('span');
    summary.className = 'notice-post-summary';
    summary.textContent = notice.summary;
    copy.append(title, summary);
    const meta = document.createElement('span');
    meta.className = 'notice-post-meta';
    if (notice.pinned) {
      const pinned = document.createElement('span');
      pinned.className = 'notice-pinned';
      pinned.textContent = '고정';
      meta.append(pinned);
    }
    const date = document.createElement('time');
    date.className = 'notice-date';
    date.textContent = notice.date;
    meta.append(date);
    const arrow = document.createElement('span');
    arrow.className = 'notice-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '›';
    button.append(label, copy, meta, arrow);
    button.addEventListener('click', () => {
      dialogCategory.textContent = notice.category;
      dialogTitle.textContent = notice.title;
      dialogAuthor.textContent = notice.author;
      dialogDate.textContent = notice.date;
      dialogBody.textContent = notice.body;
      noticeDialog.showModal();
    });
    noticeList.append(button);
  });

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
