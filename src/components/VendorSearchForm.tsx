import React, { useState } from 'react';
import './VendorSearchForm.css';

interface VendorSearchFormProps {
  onSearch: (name: string, allStatus: boolean) => void;
  isLoading: boolean;
}

const VendorSearchForm: React.FC<VendorSearchFormProps> = ({ onSearch, isLoading }) => {
  const [name, setName] = useState('');
  const [allStatus, setAllStatus] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSearch(name.trim(), allStatus);
    }
  };

  return (
    <div className="search-form-container">
      <h1>Vendor Search</h1>
      <form onSubmit={handleSubmit} className="search-form">
        <div className="form-group">
          <label htmlFor="name">Vendor Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter vendor name..."
            className="search-input"
          />
        </div>
        
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={allStatus}
              onChange={(e) => setAllStatus(e.target.checked)}
            />
            Include all statuses (not just approved)
          </label>
        </div>
        
        <button 
          type="submit" 
          disabled={isLoading || !name.trim()}
          className="search-button"
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>
    </div>
  );
};

export default VendorSearchForm;
