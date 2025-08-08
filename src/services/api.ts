import axios from 'axios';
import { VendorApplication } from '../types/VendorApplication';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://hundryhog-181825933278.us-west1.run.app'; // Your deployed FastAPI backend

export const searchVendorsByName = async (
  name: string, 
  allStatus: boolean = false
): Promise<VendorApplication[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/applicants`, {
      params: {
        name: name,
        all_status: allStatus
      }
    });
    
    // Handle the case where API returns a message instead of data
    if (response.data.message) {
      throw new Error(response.data.message);
    }
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`API Error: ${error.response?.data?.detail || error.message}`);
    }
    throw error;
  }
};

export const searchVendorsByAddress = async (
  contains: string
): Promise<VendorApplication[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/applicants/address`, {
      params: {
        contains: contains
      }
    });
    
    // Handle the case where API returns a message instead of data
    if (response.data.message) {
      throw new Error(response.data.message);
    }
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`API Error: ${error.response?.data?.detail || error.message}`);
    }
    throw error;
  }
};

export const searchVendorsNearby = async (
  lat: number,
  long: number,
  allStatus: boolean = false
): Promise<VendorApplication[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/applicants/nearby`, {
      params: {
        lat: lat,
        long: long,
        all_status: allStatus
      }
    });
    
    // Handle the case where API returns a message instead of data
    if (response.data.message) {
      throw new Error(response.data.message);
    }
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`API Error: ${error.response?.data?.detail || error.message}`);
    }
    throw error;
  }
};
