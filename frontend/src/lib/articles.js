// frontend/lib/articles.js
export function filterAndSort(articles, {query='', sort='desc'} = {}) {
    const q = (query || '').toLowerCase().trim();
    const result = articles.filter(a => {
      if (!q) return true;
      return (a.title||'').toLowerCase().includes(q) ||
             (a.summary||'').toLowerCase().includes(q);
    });
    result.sort((a,b) => (new Date(sort==='asc'? a.date : b.date)) - (new Date(sort==='asc'? b.date : a.date)));
    return result;
  }
  