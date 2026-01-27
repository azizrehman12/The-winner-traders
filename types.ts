export interface Testimonial {
  id: string;
  name: string;
  before: string;
  after: string;
  timeframe: string;
  avatar: string;
}

export interface RoadmapStep {
  phase: number;
  title: string;
  description: string;
  details: string[];
  label?: string;
}

export interface Review {
  name: string;
  position: string;
  image: string;
  rating: number;
}

export interface SuccessClip {
  videoThumb: string;
  videoUrl: string;
  name?: string;
  result?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  color: string;
  icon: React.ReactElement;
}