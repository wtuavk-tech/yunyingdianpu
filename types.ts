
export interface StoreInfo {
  operator: string;
  source: string;
  storeName: string;
  platform: '京东' | '淘宝';
}

export interface SearchResult {
  match: StoreInfo | null;
  query: string;
}
