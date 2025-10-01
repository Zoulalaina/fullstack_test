
"use client";


import { useState, useEffect, useRef } from 'react';

const CHAT_URL = process.env.NEXT_PUBLIC_CHAT_URL || 'http://localhost:8001/chat';

export default function ArticlesPage(){
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('desc');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const debounceRef = useRef(null);

  useEffect(() => { fetchArticles(); }, [sort]);

  function fetchArticles(q = query){
    setLoading(true); setError(null);
    fetch(`/api/articles?query=${encodeURIComponent(q)}&sort=${sort}`)
      .then(r => { if(!r.ok) throw new Error('Erreur réseau'); return r.json(); })
      .then(data => setArticles(data.data))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }

  function onSearchChange(e){
    const v = e.target.value;
    setQuery(v);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchArticles(v), 300);
  }

  // Chat widget (simple)
  const [chatMsg, setChatMsg] = useState('');
  const [chatResp, setChatResp] = useState(null);

  async function sendChat(){
    setChatResp(null);
    try {
      const r = await fetch(CHAT_URL, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({message: chatMsg})
      });
      const js = await r.json();
      setChatResp(js);
    } catch(e) {
      setChatResp({answer: 'Erreur connexion au service chat.'});
    }
  }

  return (
    <div className="p-6">
      <header className='py-3 mb-4 border-bottom'>
        <div className='container d-flex flex-wrap justify-content-center'>
          <a className="d-flex align-items-center mb-3 mb-lg-0 me-lg-auto link-body-emphasis text-decoration-none"><h1>Articles</h1></a>

          <form className="col-12 col-lg-auto mb-3 mb-lg-0">
            <input value={query} onChange={onSearchChange} placeholder="Rechercher titre ou résumé" className='form-control'/>
          </form>
          <div className='text-end'>
            <button className='btn btn-primary'onClick={() => setSort(s => s === 'desc' ? 'asc' : 'desc')}>Trier par date</button>
         
          </div>
        </div>
      </header>

      {loading && <div>Chargement...</div>}
      {error && <div className="text-red-600">Erreur: {error}</div>}
      {!loading && !error && articles.length === 0 && <div>Aucun résultat</div>}

      <div className='container'>
        <div className='my-3 p-3 bg-body rounded shadow-sm'>
          <div className='d-flex text-body-secondary pt-3'>
            <ul>
              {articles.map(a => (
                <li key={a.id} className="pb-3 mb-0 small lh-sm border-bottom">
                  <h3>{a.title}</h3>
                  <small className='d-block text-gray-dark'>{a.date}</small>
                  <p>{a.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <hr className="my-6" />
      <div className='container'>
      <h2>Chat FAQ (Finance)</h2>
      <div className="d-flex flex-column flex-sm-row w-100 gap-2">
        <input value={chatMsg} className = 'form-control' onChange={e => setChatMsg(e.target.value)} placeholder="Posez une question (ex: Qu'est-ce que l'EBITDA?)" />
        <button className='btn btn-primary'  onClick={sendChat}>Envoyer</button>
      </div>
      {chatResp && <div className="mt-2"><strong>Réponse:</strong><div>{chatResp.answer}</div><div className="text-sm text-gray-500">Sources: {JSON.stringify(chatResp.sources)}</div></div>}



      </div>
      <div>
  <footer className="py-3 my-4">
    <ul className="nav justify-content-center border-bottom pb-3 mb-3">
      <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">Home</a></li>
      <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">Features</a></li>
      <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">Pricing</a></li>
      <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">FAQs</a></li>
      <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">About</a></li>
    </ul>
    <p className="text-center text-body-secondary">&copy; 2025 Company, Inc</p>
  </footer>
</div>

      

      

    </div>
  );
}
