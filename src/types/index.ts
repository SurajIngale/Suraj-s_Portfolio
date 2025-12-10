export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Step {
  id: string;
  number: number;
  title: string;
  description: string;
}

export interface Platform {
  id: string;
  name: string;
  icon: string;
  version: string;
  size: string;
  checksum: string;
  downloadUrl: string;
}

export type Theme = 'light' | 'dark';
