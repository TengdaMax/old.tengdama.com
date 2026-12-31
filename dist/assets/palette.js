try {
  if (localStorage.getItem('notebook:theme') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch {}
document.documentElement.classList.add('js');
