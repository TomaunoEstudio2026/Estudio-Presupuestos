
export interface ServiceItem {
  id: string;
  name: string;
  price: number | 'consult';
  description?: string;
  category?: string;
  options?: { label: string; price: number }[];
}

export interface BudgetState {
  clientInfo: {
    event: 'Fiesta de 15 años' | 'Casamiento';
    name: string;
    tel: string;
    address: string;
    email: string;
    fiestaDate: string;
    fiestaPlace: string;
    fiestaPlaceAddress: string;
    fiestaTime: string;
    // Casamiento específicos
    hasCivil: boolean;
    civilDate: string;
    civilPlace: string;
    civilTime: string;
    hasReligiosa: boolean;
    religiosaDate: string;
    religiosaPlace: string;
    religiosaTime: string;
    // 15 Años específicos
    misaBlancaDate: string;
    misaBlancaPlace: string;
    misaBlancaTime: string;
    hasMisaBlanca: boolean;
    hasRecorrido: boolean;
    hasSecondPhoto: boolean;
    hasSecondVideo: boolean;
    // Adicionales Sesión
    hasMaquillaje: boolean;
    hasEstilista: boolean;
    hasAsesora: boolean;
    hasDronSession: boolean;
    hasDronBackstage: boolean;
  };
  selectedServices: string[];
  serviceOptions: Record<string, number>; 
}

export enum ModelQuality {
  STANDARD = 'gemini-2.5-flash-image',
  HIGH_QUALITY = 'gemini-3-pro-image-preview',
}

export enum LogoStyle {
  MINIMALIST = 'Minimalista',
  MODERN = 'Moderno',
  VINTAGE = 'Vintage',
  LUXURY = 'Lujo',
}

export interface LogoRequest {
  brandName: string;
  description: string;
  style: LogoStyle;
  colorPalette: string;
  aspectRatio: string;
  quality: ModelQuality;
  referenceImage?: string;
}

export interface GeneratedLogo {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}
