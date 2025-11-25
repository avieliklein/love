export interface PhotoProps {
  src: string;
  alt: string;
  className?: string;
  type?: 'man' | 'woman';
  caption?: string;
  rotate?: number;
  filter?: string;
  // New props for draggable functionality
  isDraggable?: boolean;
  x?: number;
  y?: number;
  delay?: number;
}

export interface CandleProps {
  delay?: number;
  size?: 'sm' | 'md' | 'lg';
  x?: number;
  y?: number;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}