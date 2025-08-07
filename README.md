# Vendor Search Frontend

A modern TypeScript React application for searching mobile food vendor applications using your FastAPI backend.

## Features

- **Multiple Search Types**: 
  - **By Name**: Search for vendors by exact name match
  - **By Address**: Search for vendors whose address contains specific text
  - **By Location**: Find vendors near specific coordinates (lat/long)
- **Status Filtering**: Option to include all statuses or just approved vendors (available for name and location searches)
- **Modern UI**: Clean, responsive design with tabbed interface, loading states and error handling
- **TypeScript**: Full type safety and excellent developer experience

## Setup Instructions

### Prerequisites

Make sure your FastAPI backend is running on `http://localhost:8000`. If it's running on a different port, update the `API_BASE_URL` in `src/services/api.ts`.

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend/vendor-search
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The application will open at `http://localhost:3000`.

## Usage

### Search by Name
1. **Select "By Name" tab**
2. **Enter a vendor name** in the search field
3. **Choose status filter** (optional):
   - Unchecked: Only shows approved vendors
   - Checked: Shows vendors with all statuses
4. **Click Search** to query your FastAPI backend

### Search by Address
1. **Select "By Address" tab**
2. **Enter address keywords** (e.g., "Market St", "Downtown")
3. **Click Search** to find vendors whose address contains the text

### Search by Location
1. **Select "By Location" tab**
2. **Enter latitude and longitude** coordinates
3. **Choose status filter** (optional) for approved-only or all statuses
4. **Click Search** to find the 5 closest vendors to those coordinates

### Results Display
All searches show detailed vendor information including:
- Applicant name
- Facility type
- Status (with color-coded badges)
- Address
- Location coordinates
- Approval and expiration dates

## API Integration

The app connects to three FastAPI endpoints:

### Name Search
- **URL**: `GET /applicants`
- **Parameters**:
  - `name`: The vendor name to search for
  - `all_status`: Boolean flag for including all statuses

### Address Search
- **URL**: `GET /applicants/address`
- **Parameters**:
  - `contains`: Text that should be contained in the address

### Location Search
- **URL**: `GET /applicants/nearby`
- **Parameters**:
  - `lat`: Latitude coordinate
  - `long`: Longitude coordinate
  - `all_status`: Boolean flag for including all statuses

## File Structure

```
src/
├── components/
│   ├── EnhancedSearchForm.tsx  # Multi-type search form with tabs
│   ├── EnhancedSearchForm.css  # Enhanced form styling
│   ├── VendorResults.tsx       # Results display
│   └── VendorResults.css       # Results styling
├── services/
│   └── api.ts                  # API integration for all endpoints
├── types/
│   ├── VendorApplication.ts    # Vendor data TypeScript interface
│   └── SearchTypes.ts          # Search parameter interfaces
├── App.tsx                     # Main application component
└── App.css                     # Global styling
```

## Customization

- **API URL**: Update `API_BASE_URL` in `src/services/api.ts`
- **Styling**: Modify the CSS files for custom colors/layout
- **Fields**: Update `VendorApplication` interface if your API response changes

## Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files ready for deployment.