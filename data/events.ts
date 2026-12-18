export type EventType = 'Workshop' | 'Presentation' | 'Lecture' | 'Panel'

export type Event = {
  title: string
  venue?: string
  date: string
  link?: string
  note?: string
  type?: EventType
}

export const upcoming: Event[] = [
  {
    title: 'Research Seminar in Economic and Social History',
    venue: 'University of Regensburg, Germany',
    date: 'April 21, 2027',
    type: 'Presentation',
  },
  {
    title: 'Research Seminar in Economic History',
    venue: 'University of Mannheim, Germany',
    date: 'May 5, 2027',
    type: 'Presentation',
  },
]

export const past: Event[] = [
  {
    title: 'NLP Reading Group',
    venue: 'Imperial College London, UK',
    date: '2026',
    type: 'Presentation',
  },
  {
    title: 'Emerging Digital Methodologies Conference',
    venue: 'Jesus College, University of Oxford, UK',
    date: '2026',
    type: 'Panel',
    note: 'chaired two panels, Building the Archive and Measuring the Text; presented the AI for History Team',
  },
  {
    title: 'AI, Ethics, and Society',
    venue: 'Pastoralraum Regio Kreuzlingen, Switzerland',
    date: '2026',
    type: 'Presentation',
  },
  {
    title: 'Digital History Seminar',
    venue: 'Berlin, Germany',
    date: '2026',
    type: 'Presentation',
  },
  {
    title: 'AI in the Historical Humanities and Social Sciences',
    venue: 'University of Regensburg, Germany',
    date: '2026',
    type: 'Workshop',
  },
  {
    title: 'Computational Future',
    venue: 'EPFL, Lausanne, Switzerland',
    date: '2026',
    type: 'Presentation',
    link: 'https://computationalfuture.org/',
  },
  {
    title: 'Application of AI for the Digitalization and Analysis of Historical Data',
    venue: 'Public University of Navarre (UPNA), Spain',
    date: '2026',
    type: 'Workshop',
  },
  {
    title: 'OxDSS × TVG: AI for Digital Scholarship Workshop',
    venue: 'University of Oxford, UK',
    date: '2026',
    note: '2nd edition',
    type: 'Workshop',
  },
  {
    title: 'AI for Digital Historical Scholarship',
    venue: 'Aarhus University, Denmark',
    date: '2026',
    type: 'Workshop',
    link: 'https://cas.au.dk/en/cedhar/events/show/artikel/ai-assisted-reading-of-historical-archives-with-niclas-griesshaber',
  },
  {
    title: 'Computational History',
    venue: 'Warwick University, UK',
    date: '2026',
    type: 'Presentation',
    link: 'https://warwick.ac.uk/fac/soc/economics/research/centres/cage/events/08-05-26-computational_history_workshop/',
  },
  {
    title: 'OxDSS × TVG: AI for Digital Scholarship Workshop',
    venue: 'University of Oxford, UK',
    date: '2026',
    note: '1st edition',
    type: 'Workshop',
  },
  {
    title: 'Machine Learning and Big Data in Economic History',
    venue: 'University of Hohenheim, Germany',
    date: '2026',
    type: 'Presentation',
  },
  {
    title: 'AI Agents for Research',
    venue: 'Oxford e-Research Centre, UK',
    date: '2026',
    type: 'Presentation',
    link: 'https://www.linkedin.com/posts/dr-badran-m-e-65414b113_aiagents-claudecode-codex-activity-7463695117170720768--UBy',
  },
  {
    title: 'Beyond Automation: Artificial Intelligence and the Interpretive Traditions of the Humanities',
    venue: 'Oxford e-Research Centre, UK',
    date: '2026',
    type: 'Panel',
    link: 'https://www.linkedin.com/posts/activity-7441612197698355201-GOOx',
  },
  {
    title: 'The Oxford, Warwick and LSE Workshop in Economic History',
    venue: 'Nuffield College, UK',
    date: '2025',
    type: 'Presentation',
  },
  {
    title: 'Economic and Social History Graduate Seminar',
    venue: 'Nuffield College, UK',
    date: '2025',
    type: 'Presentation',
  },
  {
    title: 'Economic History Colloquium',
    venue: 'University of Mannheim, Germany',
    date: '2025',
    type: 'Presentation',
  },
  {
    title: 'World Economic History Congress',
    venue: 'Lund University, Sweden',
    date: '2025',
    type: 'Presentation',
  },
  {
    title: 'Joan Thirsk Dissertation Prize Lecture',
    venue: 'All Souls College, UK',
    date: '2024',
    type: 'Lecture',
    link: 'https://x.com/OxfordESH/status/1782853296878760116',
  },
]
