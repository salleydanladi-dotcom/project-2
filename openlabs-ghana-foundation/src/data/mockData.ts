import { Programme, GalleryItem, Story, DonorTestimonial, TeamMember, RegionalHub } from '../types';

import heroTechImg from '../assets/images/hero_ghana_tech_1785643154632.jpg';
import stemLabImg from '../assets/images/ghana_stem_lab_1785643166975.jpg';
import outreachImg from '../assets/images/community_outreach_ghana_1785643178662.jpg';

import abenaImg from '../assets/images/ghana_abena_dev_1785644035577.jpg';
import kwesiImg from '../assets/images/ghana_kwesi_agri_1785644048250.jpg';
import fatimaImg from '../assets/images/ghana_fatima_tutor_1785644060755.jpg';
import esiImg from '../assets/images/ghana_female_dev_1785643985162.jpg';
import yawImg from '../assets/images/ghana_male_innovator_1785643998076.jpg';
import faridaImg from '../assets/images/ghana_data_expert_1785644011450.jpg';

import hackathonKnustImg from '../assets/images/ghana_hackathon_knust_1785644445524.jpg';
import gradCeremonyImg from '../assets/images/ghana_grad_ceremony_1785644458946.jpg';
import aiWorkshopImg from '../assets/images/ghana_ai_workshop_1785644474059.jpg';
import mobileVanImg from '../assets/images/ghana_mobile_van_1785644485806.jpg';
import codingHubImg from '../assets/images/ghana_coding_hub_1785644850194.jpg';
import roboticsTeamImg from '../assets/images/ghana_robotics_team_1785644864672.jpg';
import saldanImg from '../assets/images/saldan_foundation_ghana_1785646581689.jpg';

export const programmesData: Programme[] = [
  {
    id: 'prog-1',
    title: 'Ghana Youth Coding & AI Academy',
    category: 'Coding & AI',
    description: 'An intensive 12-week bootcamp equipping young Ghanaians aged 16-25 with practical software engineering, web development, and artificial intelligence fundamentals.',
    fullDetails: 'Participants work on real-world civic and business challenges facing Ghana—such as agricultural weather monitoring, local healthcare appointment systems, and digital marketplace tools. Graduates receive accredited certificates and internship placement assistance.',
    duration: '12 Weeks (Full-time / Hybrid)',
    location: 'Accra Hub, Kumasi Hub & Online',
    ageGroup: '16 – 25 years',
    impactCount: '4,200+ Graduates',
    image: heroTechImg,
    curriculum: [
      'HTML5, CSS3, Modern JavaScript & React',
      'Python Programming & Data Analysis',
      'Artificial Intelligence Prompting & Ethics',
      'Git, GitHub Collaboration & Agile Projects',
      'Career Mentorship & CV Building'
    ],
    featured: true
  },
  {
    id: 'prog-2',
    title: 'STEM in Ghanaian Schools Initiative',
    category: 'STEM Education',
    description: 'Bringing hands-on robotics, micro-controller programming, and scientific inquiry to public basic and senior high schools across Ghana.',
    fullDetails: 'We partner with the Ghana Education Service to set up permanent solar-powered STEM corners in schools, supplying micro:bit kits, basic sensors, and teacher training to nurture early problem solvers.',
    duration: 'Ongoing Academic Term',
    location: 'Over 85 Schools across 6 Regions',
    ageGroup: '10 – 17 years',
    impactCount: '18,500+ Students Reached',
    image: stemLabImg,
    curriculum: [
      'Introduction to Circuit Design & Microcontrollers',
      'Scratch & Block-based Visual Programming',
      'Renewable Energy & Solar Kit Building',
      'Inter-school Innovation Challenge Competitions'
    ],
    featured: true
  },
  {
    id: 'prog-3',
    title: 'CodeSister Ghana (Women in Tech)',
    category: 'Women in Tech',
    description: 'A specialized mentorship and technical skills program dedicated to closing the gender gap in Ghana’s technology sector.',
    fullDetails: 'Providing all-female cohorts with dedicated female tech leads, peer support circles, cloud computing certification support, and direct pathways into tech leadership roles.',
    duration: '16 Weeks',
    location: 'Accra, Tamale & Takoradi Hubs',
    ageGroup: '18 – 30 years',
    impactCount: '2,800+ Female Tech Leaders',
    image: esiImg,
    curriculum: [
      'Full-Stack Web & Mobile App Development',
      'UI/UX Product Design Principles',
      'Cloud Fundamentals & Database Management',
      'Executive Leadership & Public Speaking'
    ],
    featured: true
  },
  {
    id: 'prog-4',
    title: 'Solar Mobile Laptop Labs for Hinterlands',
    category: 'Rural Access',
    description: 'Customized solar-powered mobile vans equipped with 30 rugged laptops and satellite internet visiting remote communities in Ghana.',
    fullDetails: 'Ensuring youth in farming and coastal towns gain essential computer literacy, typing skills, online research capabilities, and basic digital finance safety without leaving their districts.',
    duration: 'Mobile Community Visits',
    location: 'Northern, Upper East, Volta & Oti Regions',
    ageGroup: 'All Community Youth',
    impactCount: '35,000+ Rural Citizens Served',
    image: outreachImg,
    curriculum: [
      'Basic Computer Operations & Typing Mastery',
      'Internet Safety & Digital Literacy',
      'Digital Financial Literacy & Mobile Money Security',
      'e-Learning Portals & Open Educational Resources'
    ],
    featured: false
  },
  {
    id: 'prog-5',
    title: 'Ghana Social Tech Incubator',
    category: 'Entrepreneurship',
    description: 'Seed funding, cloud credits, legal guidance, and technical co-founding support for Ghanaian youth building technology solutions for local social impact.',
    fullDetails: 'Selected startup founders receive 6 months of free desk space at our Accra or Kumasi Innovation Hubs, access to angel investors, and direct mentorship from veteran African tech founders.',
    duration: '6 Months Acceleration',
    location: 'OpenLabs Innovation Tower, Accra',
    ageGroup: '18 – 35 years',
    impactCount: '64 Youth Startups Launched',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    curriculum: [
      'Product Validation & Market Research in West Africa',
      'Minimum Viable Product (MVP) Engineering',
      'Fundraising & Pitching to Angel Investors',
      'Compliance, IP & Business Registration in Ghana'
    ],
    featured: false
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Full-Stack Bootcamp Coding Session',
    category: 'Classrooms',
    image: heroTechImg,
    location: 'Accra Central Innovation Hub',
    date: 'June 2026',
    description: 'Students collaborating on modern web application projects during our intensive summer tech bootcamp.'
  },
  {
    id: 'gal-2',
    title: 'Robotics & Micro-Controller Assembly',
    category: 'Classrooms',
    image: stemLabImg,
    location: 'Kumasi STEM Academy, Ashanti Region',
    date: 'May 2026',
    description: 'Junior High School students assembling automated solar tracking sensors using micro-controllers.'
  },
  {
    id: 'gal-3',
    title: 'Community Mobile Digital Literacy Outreach',
    category: 'Outreach',
    image: outreachImg,
    location: 'Damongo, Savanna Region',
    date: 'April 2026',
    description: 'Our mobile solar van conducting a 3-day digital literacy workshop for rural youth.'
  },
  {
    id: 'gal-4',
    title: 'Ghana Youth Hackathon 2026 Live Action',
    category: 'Hackathons',
    image: hackathonKnustImg,
    location: 'KNUST Campus, Kumasi',
    date: 'March 2026',
    description: 'Over 120 young Ghanaian developers building AI solutions for local agriculture and health.',
    isVideo: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0',
    duration: '02:45',
    videoFrames: [
      { image: hackathonKnustImg, caption: 'Opening pitch session at KNUST Innovation Center, Kumasi' },
      { image: codingHubImg, caption: 'Teams writing full-stack code and integrating weather APIs' },
      { image: roboticsTeamImg, caption: 'Hardware prototyping with IoT agricultural sensors' },
      { image: abenaImg, caption: 'Final project demonstration to judges and investors' }
    ]
  },
  {
    id: 'gal-5',
    title: 'CodeSister Cohort Graduation Ceremony',
    category: 'Graduation',
    image: gradCeremonyImg,
    location: 'National Theatre, Accra',
    date: 'January 2026',
    description: 'Celebrating 250 young Ghanaian women graduating with certified full-stack development skills.'
  },
  {
    id: 'gal-6',
    title: 'AI Awareness Workshop for High Schoolers',
    category: 'Classrooms',
    image: aiWorkshopImg,
    location: 'Tamale Senior High School, Northern Region',
    date: 'February 2026',
    description: 'Interactive introduction to artificial intelligence tools, prompt engineering, and responsible usage.',
    isVideo: true,
    videoUrl: 'https://www.youtube.com/embed/L_LUpnjgPso?autoplay=1&mute=0',
    duration: '03:15',
    videoFrames: [
      { image: aiWorkshopImg, caption: 'Tamale High School students learning AI prompt engineering' },
      { image: stemLabImg, caption: 'Hands-on practice in modern computer laboratory' },
      { image: fatimaImg, caption: 'Educator guiding students through machine learning logic' },
      { image: heroTechImg, caption: 'Group presentation of student AI prototype projects' }
    ]
  },
  {
    id: 'gal-7',
    title: 'Solar Mobile Fleet Field Demonstration',
    category: 'Outreach',
    image: mobileVanImg,
    location: 'Bolgatanga Rural Outreach, Upper East',
    date: 'July 2026',
    description: 'Bringing solar-powered internet and laptops directly to remote primary schools in Upper East Ghana.',
    isVideo: true,
    videoUrl: 'https://www.youtube.com/embed/3JZ_D3ELwOQ?autoplay=1&mute=0',
    duration: '04:10',
    videoFrames: [
      { image: mobileVanImg, caption: 'Solar Mobile Van arrival in Bolgatanga village' },
      { image: outreachImg, caption: 'Outdoor setup with solar laptops under shade' },
      { image: faridaImg, caption: 'First-time typing and scratch programming exercises' },
      { image: gradCeremonyImg, caption: 'Community certificate distribution for participants' }
    ]
  }
];

export const storiesData: Story[] = [
  {
    id: 'story-1',
    name: 'Abena Mensah',
    region: 'Greater Accra Region',
    role: 'Junior Frontend Developer at Hubtel Ghana',
    quote: 'OpenLabs gave me the confidence, laptop access, and mentorship I needed to switch from unemployment to a thriving tech career.',
    fullStory: 'Before joining the OpenLabs Ghana Youth Coding Academy, Abena had limited access to computers in Jamestown, Accra. Through 12 weeks of hands-on React development and dedicated female mentorship, she mastered modern web development. Today, she builds user interfaces at Hubtel Ghana and mentors young girls in digital skills.',
    program: 'Ghana Youth Coding & AI Academy',
    image: abenaImg,
    year: '2025 Graduate'
  },
  {
    id: 'story-2',
    name: 'Kwesi Osei-Boateng',
    region: 'Ashanti Region',
    role: 'Co-founder of AgriSmart Mobile App',
    quote: 'We built a functional weather and crop market app during the OpenLabs Kumasi Hackathon. The incubator grant turned our student project into a real agritech business.',
    fullStory: 'Kwesi attended the STEM lab at his senior high school in Kumasi. After learning Python, weather API integration, and mobile UI design, he partnered with classmates to build a USSD & Android platform helping maize and cocoa farmers track current market prices in Ashanti and Techiman.',
    program: 'Ghana Social Tech Incubator',
    image: kwesiImg,
    year: '2024 Alumni'
  },
  {
    id: 'story-3',
    name: 'Fatima Yakubu',
    region: 'Northern Region',
    role: 'Community Digital Fellow & Tutor',
    quote: 'Bringing solar-powered mobile laptops to remote schools in Damongo changed everything. Children who had only drawn keyboards on blackboards now type and write code.',
    fullStory: 'Fatima experienced the digital divide firsthand growing up in Tamale. After graduating from the CodeSister initiative, she joined the OpenLabs Mobile Rural Fleet, delivering hands-on computer literacy to over 4,000 students across 18 rural districts in Northern Ghana.',
    program: 'CodeSister & Solar Mobile Lab',
    image: fatimaImg,
    year: '2025 Fellow'
  },
  {
    id: 'story-4',
    name: 'Yaw Amankwah Gyasi',
    region: 'Eastern Region (Koforidua)',
    role: 'Cloud Infrastructure Associate at mPharma',
    quote: 'From practicing code syntax on a borrowed smartphone in Koforidua to managing cloud infrastructure for West African healthtech, OpenLabs changed my destiny.',
    fullStory: 'Yaw received a full merit scholarship to OpenLabs after winning a regional high school innovation challenge. He specialized in Linux administration, Docker, and cloud architecture. He now helps maintain digital health systems serving over 100 community pharmacies across Ghana and Nigeria.',
    program: 'Ghana Youth Coding & AI Academy',
    image: yawImg,
    year: '2023 Alumni'
  },
  {
    id: 'story-5',
    name: 'Esi Addo-Kufuor',
    region: 'Western Region (Takoradi)',
    role: 'AI & Data Product Specialist',
    quote: 'CodeSister provided an empowering network of ambitious Ghanaian women in tech. We created AI tools customized for local markets.',
    fullStory: 'Esi led her cohort project in Takoradi—an intelligent inventory forecasting system for market women and SME traders in Sekondi-Takoradi. Her solution won the 2025 Western Region Digital Challenge, leading to a full-time product role at an international e-commerce firm.',
    program: 'CodeSister Ghana (Women in Tech)',
    image: esiImg,
    year: '2024 Alumni'
  },
  {
    id: 'story-6',
    name: 'Farida Mahama',
    region: 'Upper East Region (Bolgatanga)',
    role: 'Health Informatics & Data Officer',
    quote: 'The mobile lab proved that talent is evenly distributed across Ghana, even if opportunity is not. It gave me the skills to land a meaningful career in data science.',
    fullStory: 'Farida first used a computer when the OpenLabs Solar Mobile Van visited her school in Bolgatanga. She went on to complete advanced data analytics modules in SQL and Python, and now works with regional health directorates to visualize maternal and child healthcare data in Upper East.',
    program: 'Solar Mobile Laptop Labs',
    image: faridaImg,
    year: '2025 Graduate'
  }
];

export const donorTestimonialsData: DonorTestimonial[] = [
  {
    id: 'donor-saldan',
    name: 'Salley Danladi',
    organization: 'SALDAN FOUNDATION',
    avatar: saldanImg,
    comment: 'Medase and warm greetings! At SALDAN FOUNDATION, our mission is to empower young Ghanaians across every region—from Accra to Tamale—with world-class technology, AI, and coding skills. We are extremely proud to support OpenLabs Ghana Foundation with laptop donations, solar mobile hubs, and merit scholarships. Together, we are building a brighter, tech-driven future for Ghana!',
    type: 'Lead Philanthropic Partner & Major Supporter',
    contribution: 'GH₵ 250,000 Major Tech & Laptop Education Grant'
  },
  {
    id: 'donor-1',
    name: 'Dr. Ernestina Ansah',
    organization: 'Global African Education Trust',
    avatar: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=200&q=200',
    comment: 'OpenLabs Ghana Foundation is one of the most transparent and high-impact NGOs in West Africa. Every dollar directly funds real computers, internet bundles, and certified instructors on the ground in Ghana.',
    type: 'International Foundation',
    contribution: '$50,000 Annual STEM Grant'
  },
  {
    id: 'donor-2',
    name: 'Kofi Sarpong',
    organization: 'Accra Tech Professionals Network',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=200',
    comment: 'As a Ghanaian diaspora donor, I want to see tangible progress back home. Visiting their Kumasi and Tamale labs confirmed that OpenLabs is transforming lives with genuine technical depth.',
    type: 'Individual Donor',
    contribution: 'Monthly MoMo Supporter'
  },
  {
    id: 'donor-3',
    name: 'Grace Ofori-Atta',
    organization: 'MTN Ghana Foundation CSR',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=200',
    comment: 'Partnering with OpenLabs for our digital inclusion drive has yielded incredible results. Their team is disciplined, accountable, and deeply rooted in local Ghanaian communities.',
    type: 'Corporate Partner',
    contribution: 'Connectivity & Hardware Partner'
  }
];

export const regionalHubsData: RegionalHub[] = [
  {
    id: 'hub-accra',
    name: 'OpenLabs Greater Accra Innovation Tower',
    region: 'Greater Accra Region',
    address: 'Ring Road Central, near Kwame Nkrumah Circle, Accra',
    studentsTrained: 8500,
    coordinates: { x: 52, y: 82 },
    leads: 'Kojo Addo & Sarah Mills',
    activeLabs: 4
  },
  {
    id: 'hub-kumasi',
    name: 'Kumasi Tech & STEM Hub',
    region: 'Ashanti Region',
    address: 'Adum, opposite Cultural Centre, Kumasi',
    studentsTrained: 5200,
    coordinates: { x: 42, y: 65 },
    leads: 'Emmanuel Owusu',
    activeLabs: 3
  },
  {
    id: 'hub-tamale',
    name: 'Northern Digital Innovation Hub',
    region: 'Northern Region',
    address: 'Near Education Ridge, Tamale',
    studentsTrained: 3800,
    coordinates: { x: 48, y: 35 },
    leads: 'Sulemana Ibrahim',
    activeLabs: 2
  },
  {
    id: 'hub-takoradi',
    name: 'Western Maritime & ICT Hub',
    region: 'Western Region',
    address: 'Commercial Area, Takoradi',
    studentsTrained: 2400,
    coordinates: { x: 28, y: 88 },
    leads: 'Efua Mensah',
    activeLabs: 2
  },
  {
    id: 'hub-ho',
    name: 'Volta Digital Opportunity Centre',
    region: 'Volta Region',
    address: 'Ho Central, Volta Region',
    studentsTrained: 1900,
    coordinates: { x: 68, y: 70 },
    leads: 'Prosper Agbesi',
    activeLabs: 1
  }
];

export const teamMembersData: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Dr. Kwame Botchway',
    role: 'Executive Director & Co-Founder',
    bio: 'Former Senior Software Engineer and Education Researcher with over 15 years experience driving digital inclusion in West Africa.',
    image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=400'
  },
  {
    id: 'team-2',
    name: 'Ama Serwaa Darko',
    role: 'Director of Programmes & Curriculum',
    bio: 'Tech educator and advocate for women in STEM, leading curriculum development across our 5 regional hubs in Ghana.',
    image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=400&q=400'
  },
  {
    id: 'team-3',
    name: 'Nii Laryea Quaye',
    role: 'Head of Mobile Rural Outreach',
    bio: 'Pioneered our solar-powered mobile laptop fleet, connecting over 80 remote Ghanaian farming villages to internet education.',
    image: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=400&q=400'
  }
];
