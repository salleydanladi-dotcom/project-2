export interface Programme {
  id: string;
  title: string;
  category: 'Coding & AI' | 'STEM Education' | 'Women in Tech' | 'Rural Access' | 'Entrepreneurship';
  description: string;
  fullDetails: string;
  duration: string;
  location: string;
  ageGroup: string;
  impactCount: string;
  image: string;
  curriculum: string[];
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Classrooms' | 'Outreach' | 'Hackathons' | 'Graduation' | 'Videos';
  image: string;
  location: string;
  date: string;
  description: string;
  isVideo?: boolean;
  videoUrl?: string;
  duration?: string;
  videoFrames?: { image: string; caption: string }[];
}

export interface Story {
  id: string;
  name: string;
  region: string;
  role: string;
  quote: string;
  fullStory: string;
  program: string;
  image: string;
  year: string;
}

export interface DonorTestimonial {
  id: string;
  name: string;
  organization: string;
  avatar: string;
  comment: string;
  type: 'Corporate Partner' | 'Individual Donor' | 'International Foundation' | 'Lead Philanthropic Partner' | string;
  contribution: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
}

export interface RegionalHub {
  id: string;
  name: string;
  region: string;
  address: string;
  studentsTrained: number;
  coordinates: { x: number; y: number }; // Percentage positioning on Ghana map vector
  leads: string;
  activeLabs: number;
}
