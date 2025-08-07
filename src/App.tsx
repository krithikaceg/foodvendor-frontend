import React, { useState } from 'react';
import EnhancedSearchForm from './components/EnhancedSearchForm';
import VendorResults from './components/VendorResults';
import { searchVendorsByName, searchVendorsByAddress, searchVendorsNearby } from './services/api';
import { VendorApplication } from './types/VendorApplication';
import { SearchParams } from './types/SearchTypes';
import './App.css';

function App() {
  const [vendors, setVendors] = useState<VendorApplication[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);

  const handleSearch = async (params: SearchParams) => {
    setIsLoading(true);
    setError(null);
    setSearchParams(params);
    
    try {
      let results: VendorApplication[] = [];
      
      switch (params.type) {
        case 'name':
          if (params.name) {
            results = await searchVendorsByName(params.name, params.nameAllStatus || false);
          }
          break;
        case 'address':
          if (params.address) {
            results = await searchVendorsByAddress(params.address);
          }
          break;
        case 'nearby':
          if (params.lat !== undefined && params.long !== undefined) {
            results = await searchVendorsNearby(params.lat, params.long, params.nearbyAllStatus || false);
          }
          break;
        default:
          throw new Error('Invalid search type');
      }
      
      setVendors(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setVendors([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <EnhancedSearchForm onSearch={handleSearch} isLoading={isLoading} />
      <VendorResults 
        vendors={vendors}
        isLoading={isLoading}
        error={error}
        searchParams={searchParams}
      />
    </div>
  );
}

export default App;
