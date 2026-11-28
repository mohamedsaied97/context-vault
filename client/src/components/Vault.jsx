import { useState, useEffect } from 'react';
const API_URL = import.meta.env.VITE_API_URL || 'https://context-vault-sand.vercel.app';

export default function Vault({ token, onLogout }) {
  const [entries, setEntries] = useState([]);
  const [sentence, setSentence] = useState('');
  const [source, setSource] = useState('');
  const [contextTag, setContextTag] = useState('');
  const [notes, setNotes] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    const res = await fetch(`${API_URL}/api/entries`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setEntries(data);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const isDuplicate = entries.some(
      (item) => item.sentence.trim().toLowerCase() === sentence.trim().toLowerCase()
    );

    if (isDuplicate) {
      alert('This sentence is already in your Vault!');
      return;
    }
    const res = await fetch(`${API_URL}/api/entries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        sentence,
        source,
        context_tag: contextTag,
        notes,
      }),
    });

    if (res.ok) {
      const newEntry = await res.json();
      setEntries([newEntry, ...entries]);
      setSentence('');
      setSource('');
      setContextTag('');
      setNotes('');
    }
  };

  const handleToggleMastered = async (id) => {
    const res = await fetch(`${API_URL}/api/entries/${id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      const updated = await res.json();
      setEntries(entries.map((item) => (item.id === id ? updated : item)));
    }
  };

  const handleDelete = async (id) => {
    const res = await fetch(`${API_URL}/api/entries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      setEntries(entries.filter((item) => item.id !== id));
    }
  };

  // حساب نسبة الإتقان للـ Progress Bar
  const masteredCount = entries.filter((item) => item.is_mastered).length;
  const progressPercent = entries.length === 0 ? 0 : Math.round((masteredCount / entries.length) * 100);

  // الفلترة + البحث
  const filteredEntries = entries.filter((item) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'mastered' && item.is_mastered) ||
      (filter === 'learning' && !item.is_mastered);

    const query = search.toLowerCase();
    const matchesSearch =
      item.sentence.toLowerCase().includes(query) ||
      (item.source && item.source.toLowerCase().includes(query)) ||
      (item.context_tag && item.context_tag.toLowerCase().includes(query));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="vault-container">
      {/* Header */}
      <div className="header">
        <h1 className="logo">ContextVault</h1>
        <button onClick={onLogout} className="btn-outline">
          Log Out
        </button>
      </div>

      {/* Progress Bar */}
      <div className="stats-card">
        <div className="stats-top">
          <span>Mastery Progress</span>
          <span>
            {masteredCount} / {entries.length} Mastered ({progressPercent}%)
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {/* Add Sentence Form */}
      <form onSubmit={handleAdd} className="card-box form-stack">
        <h3 style={{ marginBottom: '4px', color: '#0f172a' }}>Add a New Sentence</h3>
        <textarea
          className="input"
          placeholder="Write the sentence or phrase you want to remember..."
          value={sentence}
          onChange={(e) => setSentence(e.target.value)}
          required
          rows={2}
        />
        <div className="form-row">
          <input
            className="input"
            type="text"
            placeholder="Source (Book, Podcast, Article...)"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
          <input
            className="input"
            type="text"
            placeholder="Tag (Idiom, Work, Quote...)"
            value={contextTag}
            onChange={(e) => setContextTag(e.target.value)}
          />
        </div>
        <input
          className="input"
          type="text"
          placeholder="Personal notes or vocabulary meaning (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <button type="submit" className="btn-primary">
          + Save to Vault
        </button>
      </form>

      {/* Filter & Search Bar */}
      <div className="controls-bar">
        <div className="filter-tabs">
          <button
            className={`tab-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({entries.length})
          </button>
          <button
            className={`tab-btn ${filter === 'learning' ? 'active' : ''}`}
            onClick={() => setFilter('learning')}
          >
            Learning ({entries.length - masteredCount})
          </button>
          <button
            className={`tab-btn ${filter === 'mastered' ? 'active' : ''}`}
            onClick={() => setFilter('mastered')}
          >
            Mastered ({masteredCount})
          </button>
        </div>

        <input
          className="input search-input"
          type="text"
          placeholder="Search sentences, tags..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Entries List */}
      {filteredEntries.length === 0 ? (
        <div className="empty-state">
          <p>No sentences found. Add your first one above!</p>
        </div>
      ) : (
        <div className="entries-list">
          {filteredEntries.map((item) => (
            <div
              key={item.id}
              className={`entry-card ${item.is_mastered ? 'mastered' : ''}`}
            >
              <p className="entry-sentence">"{item.sentence}"</p>

              <div className="badges">
                {item.source && <span className="badge source">Source: {item.source}</span>}
                {item.context_tag && <span className="badge">#{item.context_tag}</span>}
              </div>

              {item.notes && <p className="entry-notes">{item.notes}</p>}

              <div className="entry-actions">
                <button
                  onClick={() => handleToggleMastered(item.id)}
                  className={`btn-master ${item.is_mastered ? 'active' : ''}`}
                >
                  {item.is_mastered ? '✓ Mastered' : 'Mark as Mastered'}
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}