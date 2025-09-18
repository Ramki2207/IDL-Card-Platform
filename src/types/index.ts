export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profilePicture?: string;
  cardNumber?: string;
  country?: string;
  phoneNumber?: string;
  gender?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  type: 'video' | 'article' | 'ebook' | 'workshop';
  url: string;
  date: string;
}

export interface NFCCardData {
  cardNumber: string;
  issuedDate: string;
  expiryDate: string;
  membershipLevel: 'standard' | 'premium' | 'vip';
}