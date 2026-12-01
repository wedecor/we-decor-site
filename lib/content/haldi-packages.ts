export interface HaldiPackage {
  name: string;
  priceFrom: number;
  includes: readonly string[];
  photoFiles: readonly string[];
  setting: 'home' | 'balcony' | 'terrace' | 'hall';
}

export const HALDI_PACKAGES: readonly HaldiPackage[] = [];
