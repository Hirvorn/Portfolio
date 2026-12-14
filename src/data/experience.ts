export interface Role {
  role: string;
  company: string;
  place: string;
  period: string;
  highlights: string[];
  current?: boolean;
}

export const experience: Role[] = [
  {
    role: 'Senior Android Engineer · Tech Lead · Google Play Developer',
    company: 'Stellantis',
    place: 'Turin, Italy',
    period: 'Jul 2022 — Present',
    current: true,
    highlights: [
      'Building the next-generation connected-car app for Abarth, Alfa Romeo, Chrysler, Citroën, Dodge, DS, FIAT, Jeep, Lancia, Maserati, Opel, Peugeot, Ram and Vauxhall, plus the Free2Move and Leasys mobility services and a collaboration with Leapmotor; own Remote Commands and security features.',
      'Delivering product innovation with Kotlin Multiplatform and Compose Multiplatform, through an AI-augmented workflow: requirements → specs → tested features → production.',
      'Introduced Jetpack Compose and led my team’s full migration from Views, now helping other teams migrate; designed the main Bluetooth service; European owner of the Google Play Console (now handed over to a dedicated team); mentor juniors under SAFe 6.0.',
    ],
  },
  {
    role: 'Android Developer · SaaS & Web Developer',
    company: 'Etinet',
    place: 'Savigliano, Italy',
    period: '2020 — Jun 2022',
    highlights: [
      'Kotlin banking and energy apps (Jetpack Compose on the newer ones) with biometrics, Android Keystore, certificate pinning and modular architecture, for Banca del Piemonte, Repower, Banco Azzoaglio, Valtek, Desa and others.',
      'Web apps and management systems (La Stampa, Specchio dei Tempi, CoRipet) and database services handling millions of daily requests.',
    ],
  },
  {
    role: 'C++ / C# Developer · Junior Data Analyst',
    company: 'Bottero Glass Technologies',
    place: 'Cuneo, Italy',
    period: '2018',
    highlights: [
      'Multi-threaded client/server software classifying critical data from Siemens PLCs.',
      'Remote maintenance of codebases for plants in China, India, Brazil, Slovakia, Czechia, Germany, France and Italy.',
    ],
  },
  {
    role: 'Freelance Android / C# Developer',
    company: 'Independent',
    place: 'Cuneo & Turin, Italy',
    period: '2013 — 2020',
    highlights: [
      'Many small apps for local businesses, including a DJI drone companion app for flight statistics and analytics.',
      'In parallel: IT hardware specialist, network technician and web developer.',
    ],
  },
];

export const education = [
  { title: 'Computer Science studies', place: 'University of Turin', note: 'All exams completed' },
  { title: 'Diploma in Information Technology', place: 'ITIS “Mario Delpozzo”, Cuneo', note: '' },
];
