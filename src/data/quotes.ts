export interface NostalgicQuote {
  id: string;
  hindiQuote: string;
  englishTranslation: string;
  speaker: string;
  tag: string;
}

export const NOSTALGiC_QUOTES: NostalgicQuote[] = [
  {
    id: 'q1',
    hindiQuote: 'Koshish karne walon ki kabhi haar nahi hoti... Chahe padhai ho ya deewar pe painting! Bajaate Raho!',
    englishTranslation: "Those who persevere never fail... whether it's deep study or painting a mural! Keep creating!",
    speaker: 'Harivansh Rai Bachchan / Studio Philosophy',
    tag: 'Study & Creation Mantra'
  },
  {
    id: 'q2',
    hindiQuote: 'Deewar ki har khali jagah ek naye vichar aur naye sapne ka canvas hai.',
    englishTranslation: 'Every blank wall is a canvas waiting for a new thought and a bold new dream.',
    speaker: 'Mural Studio Artist',
    tag: 'Wall Painting Inspiration'
  },
  {
    id: 'q3',
    hindiQuote: 'Raat ke 3 baje, garam chai ki pyali, desk lamp ki peeli roshni aur lo-fi study beats...',
    englishTranslation: '3 AM late night study, warm chai, amber desk lamp beam, and soothing lofi focus rhythms...',
    speaker: 'Late Night Study Nook',
    tag: 'Study Room Atmosphere'
  },
  {
    id: 'q4',
    hindiQuote: 'Har ek brush stroke me ek kahani hai... bilkul har ek kitab ke panno ki tarah.',
    englishTranslation: 'Every brush stroke tells a story... just like the pages of a beloved textbook.',
    speaker: 'Art Nook Thoughts',
    tag: 'Art & Academic Harmony'
  },
  {
    id: 'q5',
    hindiQuote: 'Focus badhao, anxiety ghatao... Deewaron pe rang bharo aur Bajaate Raho!',
    englishTranslation: 'Boost focus, reduce stress... Fill the studio walls with vibrant colors and keep grinding!',
    speaker: '93.5 Studio Focus',
    tag: 'Bajaate Raho Philosophy'
  },
  {
    id: 'q6',
    hindiQuote: 'Chalkboard par likhi baatein yaad rehti hain, jab tak dil se samjha jaye.',
    englishTranslation: 'Notes written on a chalkboard stick in memory when learned with passion.',
    speaker: 'Studio Classroom',
    tag: 'Memory & Learning'
  }
];

export const NOSTALGiC_MEMORIES = [
  {
    id: 'm1',
    title: 'Spray Paint Wall Splash',
    category: 'object' as const,
    hindiText: 'दीवार पर स्प्रे पेंट छिटकना',
    description: 'Click to splash vibrant color spray across your studio wall canvas!',
    iconName: 'Palette',
    interactiveType: 'pencil' as const
  },
  {
    id: 'm2',
    title: 'Study Desk Lamp Toggle',
    category: 'sound' as const,
    hindiText: 'डेस्क लैंप की गर्म पीली रोशनी',
    description: 'Toggle the cozy amber desk lamp glow for late-night study and painting sessions.',
    iconName: 'Volume2',
    interactiveType: 'horn' as const
  },
  {
    id: 'm3',
    title: 'Study Pomodoro Focus Chime',
    category: 'memory' as const,
    hindiText: 'ध्यान केंद्रित घंटी',
    description: 'Ring the study bell to signify the start of a productive 25-minute study sprint.',
    iconName: 'Zap',
    interactiveType: 'walkman' as const
  },
  {
    id: 'm4',
    title: 'Steaming Chai & Book Break',
    category: 'slang' as const,
    hindiText: 'चाय और किताब ब्रेक',
    description: 'Sip hot cardamom chai while reviewing sticky notes on your study wall.',
    iconName: 'Radio',
    interactiveType: 'crackle' as const
  }
];

