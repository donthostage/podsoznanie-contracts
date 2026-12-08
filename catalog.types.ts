export type TableZone = "lounge" | "main" | "vip";
export type TableFeature = "playstation";

export interface VenueContacts {
  phone: string;
  telegramUrl: string;
}

export interface TablePosition {
  /** Horizontal percentage measured from the left edge of the floor plan. */
  x: number;
  /** Vertical percentage measured from the top edge of the floor plan. */
  y: number;
}

interface TableDetails {
  id: string;
  label: string;
  zone: TableZone;
  position: TablePosition;
  description: string;
  features: TableFeature[];
  /** Null means the venue has not confirmed a capacity. */
  capacity: number | null;
}

export type CatalogTable = TableDetails & (
  | { photo: string; photoCaption: string }
  | { photo: null; photoCaption: null }
);

export interface TableCatalogV1 {
  schemaVersion: 1;
  contacts: VenueContacts;
  tables: CatalogTable[];
}
