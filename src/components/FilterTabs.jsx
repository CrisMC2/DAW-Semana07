export default function FilterTabs({ active, onChange, favCount }) {
  const tabs = [
    { id: 'all', label: 'Todos' },
    { id: 'favorites', label: `★ Favoritos (${favCount})` },
  ]

  return (
    <div className="filter-tabs">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`tab-btn ${active === tab.id ? 'active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
