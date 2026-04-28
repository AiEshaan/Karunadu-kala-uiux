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
  videoUrl?: string;
  audioUrl?: string;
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
  rating?: string;
  videoUrl?: string;
  audioUrl?: string;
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

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  imageUrl: string;
  caption: string;
  location?: string;
  timestamp: any;
}
