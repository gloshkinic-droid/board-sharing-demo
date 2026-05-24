export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  mediaUrl?: string;
  choices?: { label: string; action: string }[];
  isSimulatedAd?: boolean;
  adId?: string;
  specialType?: 'ocr_upload' | 'selection_step' | 'cat_ai_search' | 'love_input' | 'love_report';
}

export interface AdItem {
  id: string;
  title: string;
  category: string;
  description: string;
  contact: string;
  phone: string;
  imageUrl?: string;
  paperStyle: 'A4_vertical' | 'A4_horizontal' | 'A6_horizontal' | 'ripped_bottom';
  likes: number;
  comments: number;
  address?: string;
  date: string;
}

export interface CompatibilityResult {
  names: [string, string];
  dates: [string, string];
  photos: [string[], string[]];
  visualScore: number;
  visualText: string;
  numerologyScore: number;
  numerologyText: string;
  musicScore: number;
  musicText: string;
  totalScore: number;
  verdict: string;
}
