import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/Umpires.css';

const Umpires = () => {
  const [umpires, setUmpires] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUmpire, setNewUmpire] = useState({
    Name: '',
    Country: '',
    Experience: '',
    DateOfBirth: ''
  });

  // Fetch all umpires from backend
  const fetchUmpires = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/admin/umpires');
      console.log(response.data);
      setUmpires(response.data[0]);
    } catch (err) {
      console.error('Error fetching umpires:', err);
    }
  };

  useEffect(() => {
    fetchUmpires();
  }, []);

  // Handle input change for new umpire
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUmpire({
      ...newUmpire,
      [name]: value,
    });
  };

  // Add new umpire
  const handleAddUmpire = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/umpires', newUmpire);
      setShowAddModal(false);
      setNewUmpire({
        Name: '',
        Country: '',
        Experience: '',
        DateOfBirth: ''
      });
      fetchUmpires();
    } catch (err) {
      console.error('Error adding umpire:', err);
    }
  };

  // Delete umpire by ID
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this umpire?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/umpires/${id}`);
        fetchUmpires();
      } catch (err) {
        console.error('Error deleting umpire:', err);
      }
    }
  };

  return (
    <div className="umpires-container">
      <div className="umpires-header">
        <h2 className="umpires-title">🏏 Umpires Management</h2>
        <button 
          className="add-umpire-button" 
          onClick={() => setShowAddModal(true)}
        >
          ➕ Add New Umpire
        </button>
      </div>

      {umpires.length === 0 ? (
        <div className="umpires-empty">
          <div className="umpires-empty-icon">🏏</div>
          <h3>No Umpires Available</h3>
          <p>There are currently no umpires registered in the system.</p>
        </div>
      ) : (
        <table className="umpires-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Country</th>
              <th>Experience (Years)</th>
              <th>Date of Birth</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {umpires.map((umpire) => (
              <tr key={umpire.Umpire_ID}>
                <td>{umpire.Umpire_ID}</td>
                <td>{umpire.Name}</td>
                <td>{umpire.Country}</td>
                <td>{umpire.Experience}</td>
                <td>{new Date(umpire.Date_of_Birth).toLocaleDateString('en-GB')}</td>
                <td>
                  <button
                    className="action-button delete-button"
                    onClick={() => handleDelete(umpire.Umpire_ID)}
                  >
                    ❌ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal for Adding Umpire */}
      {showAddModal && (
        <div className="umpires-modal">
          <div className="umpires-modal-content">
            <h3>Add New Umpire</h3>
            <form onSubmit={handleAddUmpire}>
              <input
                type="text"
                name="Name"
                placeholder="Full Name"
                value={newUmpire.Name}
                onChange={handleInputChange}
                required
                className="umpires-input"
              />
              <input
                type="text"
                name="Country"
                placeholder="Country"
                value={newUmpire.Country}
                onChange={handleInputChange}
                required
                className="umpires-input"
              />
              <input
                type="number"
                name="Experience"
                placeholder="Years of Experience"
                value={newUmpire.Experience}
                onChange={handleInputChange}
                required
                min="0"
                className="umpires-input"
              />
              <input
                type="date"
                name="DateOfBirth"
                value={newUmpire.DateOfBirth}
                onChange={handleInputChange}
                required
                className="umpires-input"
              />
              <div className="modal-buttons">
                <button type="button" onClick={() => setShowAddModal(false)} className="close-button">
                  Cancel
                </button>
                <button type="submit" className="save-button">
                  Save Umpire
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Umpires;