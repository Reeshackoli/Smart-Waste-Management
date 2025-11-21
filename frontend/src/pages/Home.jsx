import { useState } from 'react';
import { getItemByName } from '../api/api';

function Home() {
  const [itemName, setItemName] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCheck = async (e) => {
    e.preventDefault();
    if (!itemName.trim()) {
      setError('Please enter an item name');
      setResult(null);
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await getItemByName(itemName.trim());
      setResult(response.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Item not found in the database. Please add it first.');
      } else {
        setError('Failed to check item. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case 'recyclable': return 'recyclable';
      case 'wet': return 'wet';
      case 'dry': return 'dry';
      default: return '';
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Check Waste Category</h2>
        <p style={{ marginBottom: '1.5rem', color: '#7f8c8d' }}>
          Enter an item name to find out which category it belongs to.
        </p>
        
        <form onSubmit={handleCheck}>
          <div className="form-group">
            <label htmlFor="itemName">Item Name</label>
            <input
              type="text"
              id="itemName"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="e.g., plastic bottle, banana peel, paper"
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Checking...' : 'Check Category'}
          </button>
        </form>

        {error && (
          <div className="result-box error">
            {error}
          </div>
        )}

        {result && (
          <div className={`result-box ${getCategoryColor(result.category)}`}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              {result.name.toUpperCase()}
            </div>
            <div style={{ fontSize: '1.2rem' }}>
              Category: {result.category.toUpperCase()}
            </div>
            <div style={{ fontSize: '0.9rem', marginTop: '1rem', opacity: 0.9 }}>
              {result.category === 'recyclable' && '♻️ Can be recycled'}
              {result.category === 'wet' && '🍃 Organic/Wet waste'}
              {result.category === 'dry' && '🗑️ Dry waste'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
