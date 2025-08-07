import React, { useState } from 'react';
import { SearchParams, SearchType } from '../types/SearchTypes';
import './EnhancedSearchForm.css';

interface EnhancedSearchFormProps {
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

const EnhancedSearchForm: React.FC<EnhancedSearchFormProps> = ({ onSearch, isLoading }) => {
  const [searchType, setSearchType] = useState<SearchType>('name');
  const [name, setName] = useState('');
  const [nameAllStatus, setNameAllStatus] = useState(false);
  const [address, setAddress] = useState('');
  const [lat, setLat] = useState('');
  const [long, setLong] = useState('');
  const [nearbyAllStatus, setNearbyAllStatus] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const params: SearchParams = { type: searchType };
    
    if (searchType === 'name' && name.trim()) {
      params.name = name.trim();
      params.nameAllStatus = nameAllStatus;
    } else if (searchType === 'address' && address.trim()) {
      params.address = address.trim();
    } else if (searchType === 'nearby' && lat && long) {
      params.lat = parseFloat(lat);
      params.long = parseFloat(long);
      params.nearbyAllStatus = nearbyAllStatus;
    } else {
      return; // Don't submit if required fields are empty
    }
    
    onSearch(params);
  };

  const isFormValid = () => {
    switch (searchType) {
      case 'name':
        return name.trim().length > 0;
      case 'address':
        return address.trim().length > 0;
      case 'nearby':
        return lat && long && !isNaN(parseFloat(lat)) && !isNaN(parseFloat(long));
      default:
        return false;
    }
  };

  return (
    <div className="enhanced-search-container">
      <h1>Vendor Search</h1>
      
      <div className="search-type-tabs">
        <button 
          type="button"
          className={`tab-button ${searchType === 'name' ? 'active' : ''}`}
          onClick={() => setSearchType('name')}
        >
          By Name
        </button>
        <button 
          type="button"
          className={`tab-button ${searchType === 'address' ? 'active' : ''}`}
          onClick={() => setSearchType('address')}
        >
          By Address
        </button>
        <button 
          type="button"
          className={`tab-button ${searchType === 'nearby' ? 'active' : ''}`}
          onClick={() => setSearchType('nearby')}
        >
          By Location
        </button>
      </div>

      <form onSubmit={handleSubmit} className="enhanced-search-form">
        {searchType === 'name' && (
          <div className="search-section">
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
                  checked={nameAllStatus}
                  onChange={(e) => setNameAllStatus(e.target.checked)}
                />
                Include all statuses (not just approved)
              </label>
            </div>
          </div>
        )}

        {searchType === 'address' && (
          <div className="search-section">
            <div className="form-group">
              <label htmlFor="address">Address Contains:</label>
              <input
                type="text"
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter address keywords..."
                className="search-input"
              />
            </div>
            <p className="help-text">Search for vendors whose address contains the entered text</p>
          </div>
        )}

        {searchType === 'nearby' && (
          <div className="search-section">
            <div className="coordinate-inputs">
              <div className="form-group">
                <label htmlFor="lat">Latitude:</label>
                <input
                  type="number"
                  id="lat"
                  value={lat}
                  onChange={(e) => setLat(e.target.value)}
                  placeholder="e.g. 37.7749"
                  step="any"
                  className="search-input"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="long">Longitude:</label>
                <input
                  type="number"
                  id="long"
                  value={long}
                  onChange={(e) => setLong(e.target.value)}
                  placeholder="e.g. -122.4194"
                  step="any"
                  className="search-input"
                />
              </div>
            </div>
            
            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={nearbyAllStatus}
                  onChange={(e) => setNearbyAllStatus(e.target.checked)}
                />
                Include all statuses (not just approved)
              </label>
            </div>
            
            <p className="help-text">Find vendors near the specified coordinates (returns top 5 closest)</p>
          </div>
        )}
        
        <button 
          type="submit" 
          disabled={isLoading || !isFormValid()}
          className="search-button"
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>
    </div>
  );
};

export default EnhancedSearchForm;
