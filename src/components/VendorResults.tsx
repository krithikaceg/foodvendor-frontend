import React from 'react';
import { VendorApplication } from '../types/VendorApplication';
import { SearchParams } from '../types/SearchTypes';
import './VendorResults.css';

interface VendorResultsProps {
  vendors: VendorApplication[];
  isLoading: boolean;
  error: string | null;
  searchParams: SearchParams | null;
}

const VendorResults: React.FC<VendorResultsProps> = ({ 
  vendors, 
  isLoading, 
  error, 
  searchParams 
}) => {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusColor = (status: string) => {
    switch (status.toUpperCase()) {
      case 'APPROVED':
        return '#27ae60';
      case 'PENDING':
        return '#f39c12';
      case 'DENIED':
      case 'REJECTED':
        return '#e74c3c';
      default:
        return '#7f8c8d';
    }
  };

  if (isLoading) {
    return (
      <div className="results-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Searching for vendors...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-container">
        <div className="error">
          <h3>❌ Error</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!searchParams) {
    return null;
  }

  const getSearchDescription = () => {
    switch (searchParams.type) {
      case 'name':
        return `Name: "${searchParams.name}"`;
      case 'address':
        return `Address containing: "${searchParams.address}"`;
      case 'nearby':
        return `Near coordinates: ${searchParams.lat}, ${searchParams.long}`;
      default:
        return 'Unknown search';
    }
  };

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>Search Results</h2>
        <p className="search-description">{getSearchDescription()}</p>
        <p className="results-count">
          {vendors.length} {vendors.length === 1 ? 'result' : 'results'} found
        </p>
      </div>

      {vendors.length === 0 ? (
        <div className="no-results">
          <h3>No vendors found</h3>
          <p>Try searching with a different name or check "Include all statuses"</p>
        </div>
      ) : (
        <div className="vendor-grid">
          {vendors.map((vendor) => (
            <div key={vendor.id} className="vendor-card">
              <div className="vendor-header">
                <h3>{vendor.applicant_name}</h3>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(vendor.status) }}
                >
                  {vendor.status}
                </span>
              </div>
              
              <div className="vendor-details">
                <div className="detail-item">
                  <strong>Facility Type:</strong>
                  <span>{vendor.facility_type}</span>
                </div>
                
                <div className="detail-item">
                  <strong>Address:</strong>
                  <span>{vendor.address}</span>
                </div>
                
                <div className="detail-item">
                  <strong>Location:</strong>
                  <span>
                    {vendor.latitude.toFixed(4)}, {vendor.longitude.toFixed(4)}
                  </span>
                </div>
                
                <div className="detail-item">
                  <strong>Approved:</strong>
                  <span>{formatDate(vendor.approved)}</span>
                </div>
                
                <div className="detail-item">
                  <strong>Expires:</strong>
                  <span>{formatDate(vendor.expiration_date)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VendorResults;
