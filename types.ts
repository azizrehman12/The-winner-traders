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
  comment: string;
  photo: string;
}

export interface SuccessClip {
  name: string;
  result: string;
  videoThumb: string;
}

export interface SocialLink {
  name: string;
  url: string;
  color: string;
  icon: React.ReactElement;
}