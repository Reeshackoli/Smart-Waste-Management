import { useState, useEffect } from 'react';
import { getItems, deleteItem, updateItem } from '../api/api';

function ItemsList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: '', category: '' });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await getItems();
      setItems(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch items');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteItem(id);
        setItems(items.filter(item => item._id !== id));
      } catch (err) {
        setError('Failed to delete item');
      }
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item._id);
    setEditFormData({ name: item.name, category: item.category });
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
    setEditFormData({ name: '', category: '' });
  };

  const handleUpdateSubmit = async (id) => {
    try {
      const response = await updateItem(id, editFormData);
      setItems(items.map(item => item._id === id ? response.data : item));
      setEditingItem(null);
      setEditFormData({ name: '', category: '' });
    } catch (err) {
      setError('Failed to update item');
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">Loading items...</div></div>;
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Items List</h2>
        <p style={{ marginBottom: '1.5rem', color: '#7f8c8d' }}>
          Manage all waste items in the database.
        </p>

        {error && <div className="message message-error">{error}</div>}

        {items.length === 0 ? (
          <div className="empty-state">
            <h3>No items found</h3>
            <p>Start by adding some items to the database.</p>
          </div>
        ) : (
          <table className="items-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id}>
                  <td>
                    {editingItem === item._id ? (
                      <input
                        type="text"
                        value={editFormData.name}
                        onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                        style={{ padding: '0.5rem', width: '100%' }}
                      />
                    ) : (
                      item.name
                    )}
                  </td>
                  <td>
                    {editingItem === item._id ? (
                      <select
                        value={editFormData.category}
                        onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                        style={{ padding: '0.5rem', width: '100%' }}
                      >
                        <option value="recyclable">Recyclable</option>
                        <option value="wet">Wet</option>
                        <option value="dry">Dry</option>
                      </select>
                    ) : (
                      <span className={`category-badge ${item.category}`}>
                        {item.category}
                      </span>
                    )}
                  </td>
                  <td>
                    {editingItem === item._id ? (
                      <>
                        <button
                          onClick={() => handleUpdateSubmit(item._id)}
                          className="btn btn-success"
                          style={{ marginRight: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="btn btn-danger"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEdit(item)}
                          className="btn btn-edit"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="btn btn-danger"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ItemsList;
