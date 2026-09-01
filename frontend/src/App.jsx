import { useState, useEffect } from 'react';

function App() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ name: '', url: '', targetPrice: '' });
  const [loading, setLoading] = useState(true);

  const API_HEADERS = {
    'Content-Type': 'application/json',
    'X-API-KEY': 'local-dev-secret-key-123'
  };

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/items', { headers: API_HEADERS });
      if (response.ok) {
        const data = await response.json();
        setItems(data);
      }
    } catch (error) {
      console.error('Failed to fetch items:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: API_HEADERS,
        body: JSON.stringify({
          name: formData.name,
          url: formData.url,
          targetPrice: parseFloat(formData.targetPrice)
        })
      });

      if (response.ok) {
        setFormData({ name: '', url: '', targetPrice: '' });
        fetchItems();
      } else {
        alert('Failed to add item. Check your backend logs.');
      }
    } catch (error) {
      console.error('Error adding item:', error);
    }
  };

  return (
    /* Warm neutral background from reference */
    <div className="bg-[#FCF9F5] text-stone-800 min-h-screen p-8 md:p-12 font-sans selection:bg-[#F2D8C9]">
      <div className="max-w-5xl mx-auto space-y-12">

        {/* Header & Telemetry */}
        <header className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 border-b border-stone-200 pb-8">
          <div>
            {/* Lora font applied here for the elegant serif look */}
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-stone-900" style={{ fontFamily: "'Lora', serif" }}>
              Track Stack Shopping
            </h1>
            <p className="text-stone-500 text-sm mt-3 tracking-wide uppercase">Autonomous Item Scraping</p>
          </div>
          <div className="flex gap-3 text-xs tracking-wider">
            <div className="bg-white px-4 py-2.5 rounded-full shadow-sm border border-stone-100 text-stone-600">
              <span className="text-emerald-500 mr-1">●</span> API Online
            </div>
            <div className="bg-white px-4 py-2.5 rounded-full shadow-sm border border-stone-100 text-stone-600">
              <span className="text-sky-500 mr-1">●</span> Cron Active
            </div>
          </div>
        </header>

        {/* Onboarding Form */}
        <section className="bg-white p-8 md:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100">
          <h2 className="text-2xl mb-6 text-stone-800" style={{ fontFamily: "'Lora', serif" }}>Track New Item</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <input
              type="text" name="name" value={formData.name} onChange={handleInputChange}
              placeholder="Product Name" required
              className="bg-[#FCF9F5] border-none rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8CBAA] transition-all text-stone-700"
            />
            <input
              type="url" name="url" value={formData.url} onChange={handleInputChange}
              placeholder="URL (https://...)" required
              className="md:col-span-2 bg-[#FCF9F5] border-none rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8CBAA] transition-all text-stone-700"
            />
            <input
              type="number" step="0.01" name="targetPrice" value={formData.targetPrice} onChange={handleInputChange}
              placeholder="Target Price ($)" required
              className="bg-[#FCF9F5] border-none rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8CBAA] transition-all text-stone-700"
            />
            <button type="submit" className="md:col-span-4 bg-[#F2D8C9] hover:bg-[#E8CBAA] text-stone-800 font-medium py-3.5 rounded-2xl transition-colors text-sm tracking-wide mt-2">
              Add to Collection
            </button>
          </form>
        </section>

        {/* Tracked Items Table */}
        <section className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 overflow-hidden">
          <div className="p-8 md:p-10 border-b border-stone-100 flex justify-between items-center">
            <h2 className="text-2xl text-stone-800" style={{ fontFamily: "'Lora', serif" }}>Active Tracked Items</h2>
            <button onClick={fetchItems} className="text-xs text-stone-500 hover:text-stone-800 transition-colors uppercase tracking-widest border-b border-transparent hover:border-stone-800 pb-0.5">
              Refresh
            </button>
          </div>
          <div className="overflow-x-auto p-4 md:p-6">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="text-stone-400 uppercase text-[10px] tracking-widest">
                  <th className="p-4 font-normal">ID</th>
                  <th className="p-4 font-normal">Name</th>
                  <th className="p-4 font-normal">Target Price</th>
                  <th className="p-4 font-normal">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {loading ? (
                  <tr><td colSpan="4" className="p-8 text-center text-stone-400">Loading collection...</td></tr>
                ) : items.length === 0 ? (
                  <tr><td colSpan="4" className="p-8 text-center text-stone-400">Your collection is empty.</td></tr>
                ) : (
                  items.map(item => (
                    <tr key={item.id} className="hover:bg-[#FCF9F5] transition-colors group">
                      <td className="p-4 font-mono text-stone-300 text-xs">{(item.id).toString().padStart(2, '0')}</td>
                      <td className="p-4 font-medium text-stone-700">{item.name}</td>
                      <td className="p-4 font-mono text-stone-500">${item.targetPrice.toFixed(2)}</td>
                      <td className="p-4">
                        <a href={item.url} target="_blank" rel="noreferrer" className="text-stone-400 group-hover:text-stone-700 transition-colors truncate block max-w-[200px] md:max-w-xs">
                          View Source ↗
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </div>
  );
}

export default App;