export interface AppState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export interface Art {
  id: string;
  name?: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  masterId: string;
  history?: string;
  region?: string;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  imageUrl: string;
  artForms: string[];
  location: {
    latitude: number;
    longitude: number;
    address: string;
    region: string;
  };
  whatsapp?: string;
  isVerified: boolean;
  rating?: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  startDate: string;
  type: string;
  location: string;
}

export interface Workshop {
  id: string;
  title: string;
  instructorName: string;
  location: string;
  artType: string;
}
