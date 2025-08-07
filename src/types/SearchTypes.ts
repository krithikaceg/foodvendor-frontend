export type SearchType = 'name' | 'address' | 'nearby';

export interface SearchParams {
  type: SearchType;
  name?: string;
  nameAllStatus?: boolean;
  address?: string;
  lat?: number;
  long?: number;
  nearbyAllStatus?: boolean;
}
