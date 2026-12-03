export type Language = 'en' | 'ta';

export type ThemeMode = 'dark' | 'light';

export type PageRoute =
  | 'home'
  | 'login'
  | 'register'
  | 'terms'
  | 'privacy'
  | 'delete';

export interface FundamentalRightItem {
  number: string;
  title: string;
  articles: string;
  summary: string;
}

export interface FeatureItem {
  number: string;
  title: string;
  text: string;
  wide?: boolean;
  tamilTitle?: boolean;
}

export interface PhaseItem {
  number: string;
  title: string;
  text: string;
}

export interface TeamMemberItem {
  name: string;
  role: string;
  bio: string;
}

export interface LegalSection {
  number: string;
  heading: string;
  paragraphs: string[];
}

export interface LegalDocumentContent {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export interface LocaleMessages {
  brandEnglish: string;
  brandTamil: string;
  navFeatures: string;
  navHow: string;
  navTeam: string;
  navLogin: string;
  joinWaitlist: string;
  themeSwitchLabel: string;
  lightTheme: string;
  darkTheme: string;
  menuOpen: string;
  menuClose: string;
  heroPill: string;
  heroTitle: string;
  heroTitleLines: [string, string, string];
  heroTamilLine: string;
  heroParagraph: string;
  seeInside: string;
  rightsLabel: string;
  rightsTitle: string;
  rightsList: FundamentalRightItem[];
  featuresTitle: string;
  featuresSubtitle: string;
  featuresList: FeatureItem[];
  howTitle: string;
  phasesList: PhaseItem[];
  teamTitle: string;
  teamList: TeamMemberItem[];
  comingSoonLabel: string;
  comingSoonTitle: string;
  posterIndiaAlt: string;
  posterGlobeAlt: string;
  joinTitle: string;
  joinTitleLines: [string, string];
  joinText: string;
  emailLabel: string;
  emailPlaceholder: string;
  submitWaitlist: string;
  submittingWaitlist: string;
  consentPrefix: string;
  consentLinkText: string;
  consentSuffix: string;
  consentMissing: string;
  waitlistSuccess: string;
  waitlistNotConfigured: string;
  waitlistError: string;
  waitlistInvalidEmail: string;
  footerDescription: string;
  termsLink: string;
  privacyLink: string;
  deleteLink: string;
  footerLegal: string;
  backToTop: string;
  backToHome: string;
  languageSelector: string;
  english: string;
  tamil: string;
  navLabel: string;
  termsPage: LegalDocumentContent;
  privacyPage: LegalDocumentContent;
  deletePage: LegalDocumentContent;
  deleteForm: {
    heading: string;
    description: string;
    inputLabel: string;
    inputPlaceholder: string;
    checkButton: string;
    checkingButton: string;
    deleteButton: string;
    deletingButton: string;
    invalidEmail: string;
    notFound: string;
    verifiedFound: string;
    deletedSuccess: string;
    requestError: string;
  };
  loginPage: {
    eyebrowLeft: string;
    heroLine1: string;
    heroLine2: string;
    heroSubtitle: string;
    cardRightsTitle: string;
    cardRightsSub: string;
    cardSituationsTitle: string;
    cardSituationsSub: string;
    cardLearnTitle: string;
    cardLearnSub: string;
    copyright: string;
    welcomeBack: string;
    formTitle: string;
    formSubtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    rememberMe: string;
    forgotPassword: string;
    signIn: string;
    signingIn: string;
    newToUlagu: string;
    createAccount: string;
    backToLanding: string;
    registerEyebrow: string;
    registerTitle: string;
    registerSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    roleLabel: string;
    roleUser: string;
    roleAdmin: string;
    createAccountBtn: string;
    creatingAccountBtn: string;
    alreadyHaveAccount: string;
    signInLink: string;
  };
}

export const messages: Record<Language, LocaleMessages> = {
  en: {
    brandEnglish: 'Ulagu',
    brandTamil: 'உலகு',
    navFeatures: "What's inside",
    navHow: 'How it works',
    navTeam: 'Team',
    navLogin: 'Sign In',
    joinWaitlist: 'Join the waitlist',
    themeSwitchLabel: 'Switch theme',
    lightTheme: 'Light theme',
    darkTheme: 'Dark theme',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    heroPill: 'Free knowledge for every Indian',
    heroTitle: 'Know your rights. Learn anything. Solve it yourself.',
    heroTitleLines: [
      'Know your rights.',
      'Learn anything.',
      'Solve it yourself.',
    ],
    heroTamilLine: 'உங்கள் உரிமைகள். உங்கள் மொழியில்.',
    heroParagraph:
      'Ulagu turns government schemes, the Constitution and everyday problems into simple lessons, games and step-by-step guides, in Tamil and English.',
    seeInside: "See what's inside",
    rightsLabel: 'My Rights · நான் யார்?',
    rightsTitle: 'The six Fundamental Rights, in plain language',
    rightsList: [
      {
        number: '01',
        title: 'Right to Equality',
        articles: 'Articles 14–18',
        summary:
          'Everyone is equal before the law. The state cannot discriminate based on religion, race, caste, sex, or place of birth.',
      },
      {
        number: '02',
        title: 'Right to Freedom',
        articles: 'Articles 19–22',
        summary:
          'Protects freedom of speech, peaceful assembly, movement across India, personal liberty, and the right to education.',
      },
      {
        number: '03',
        title: 'Right against Exploitation',
        articles: 'Articles 23–24',
        summary:
          'Prohibits forced labour, human trafficking, and employment of children under 14 in hazardous work.',
      },
      {
        number: '04',
        title: 'Right to Freedom of Religion',
        articles: 'Articles 25–28',
        summary:
          'Guarantees every person the freedom to practice, profess, and propagate their faith peacefully.',
      },
      {
        number: '05',
        title: 'Cultural and Educational Rights',
        articles: 'Articles 29–30',
        summary:
          'Protects the right of communities to preserve their distinct language, script, and culture, and to run educational institutions.',
      },
      {
        number: '06',
        title: 'Right to Constitutional Remedies',
        articles: 'Article 32',
        summary:
          'Gives every citizen the power to approach the courts directly if any of their Fundamental Rights are violated.',
      },
    ],
    featuresTitle: "What's inside Ulagu",
    featuresSubtitle: 'One app instead of many, built around real situations.',
    featuresList: [
      {
        number: '01',
        title: 'Learn through games',
        text: 'Quizzes, challenges and animated lessons that make concepts stick.',
      },
      {
        number: '02',
        title: 'Solve a problem',
        text: 'Search what you are stuck on and get the answer, or be pointed to where it can be found.',
      },
      {
        number: '03',
        title: 'Government guides',
        text: 'Step-by-step help for schemes, certificates and applications you can do yourself.',
      },
      {
        number: '04',
        title: 'Daily challenges',
        text: 'Earn XP, build a streak and keep learning a little every day.',
      },
      {
        number: '05',
        title: 'My Rights · நான் யார்?',
        text: 'The Constitution of India explained through real-life situations, with helplines and a rights quiz, so you know what to do when something goes wrong.',
        wide: true,
        tamilTitle: true,
      },
    ],
    howTitle: 'How it works',
    phasesList: [
      {
        number: '01',
        title: 'Tell Ulagu your problem',
        text: 'Type it the way you would say it, in Tamil or English.',
      },
      {
        number: '02',
        title: 'Follow simple steps',
        text: 'Get a clear guide, lesson or the right you can claim.',
      },
      {
        number: '03',
        title: 'Do it yourself',
        text: 'Handle the small things on your own and know where to go for the big ones.',
      },
    ],
    teamTitle: 'The people behind Ulagu',
    teamList: [
      {
        name: 'Arun Prakash V',
        role: 'Founder & Chairman',
        bio: 'Came up with the core idea of a free knowledge app for the public, and guides its vision.',
      },
      {
        name: 'Durai Raj N',
        role: 'Co-Founder & Managing Director',
        bio: 'Developed the idea into a product, adding features such as My Rights (நான் யார்?), and leads its direction.',
      },
    ],
    comingSoonLabel: 'Coming soon',
    comingSoonTitle: 'Ulagu is coming soon',
    posterIndiaAlt:
      'Ulagu coming soon poster: the Ulagu app on a phone in front of a glowing map of India',
    posterGlobeAlt:
      'Ulagu coming soon poster: a phone showing a glowing globe, linked to icons for books, rights, learning and ideas',
    joinTitle: 'Be among the first to try Ulagu',
    joinTitleLines: ['Be among the first', 'to try Ulagu'],
    joinText:
      'Beta testing starts on 1 December 2026, and the app launches on Google Play on 8 February 2027. Join the waitlist and we will tell you when it is ready.',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    submitWaitlist: 'Join the waitlist',
    submittingWaitlist: 'Joining...',
    consentPrefix: "I agree to receive emails about Ulagu's beta and launch. See our ",
    consentLinkText: 'Privacy Policy',
    consentSuffix: '.',
    consentMissing: 'Please tick the box to agree to receive emails.',
    waitlistSuccess: "You're on the list. We will be in touch when Ulagu is ready.",
    waitlistNotConfigured:
      'The waitlist opens soon. Until then, write to ulagu2026@gmail.com.',
    waitlistError:
      'We could not join the waitlist right now. Please try again later.',
    waitlistInvalidEmail: 'Please enter a valid email address.',
    footerDescription:
      'Ulagu shares general information to help people understand their rights and public services. It is not legal advice.',
    termsLink: 'Terms & Conditions',
    privacyLink: 'Privacy Policy',
    deleteLink: 'Delete account',
    footerLegal:
      '© 2026 Ulagu Knowledge Private Limited (under incorporation), Chennai. Ulagu is an independent initiative and is not a government app.',
    backToTop: 'Back to top',
    backToHome: 'Back to home',
    languageSelector: 'Language selector',
    english: 'English',
    tamil: 'Tamil',
    navLabel: 'Main navigation',
    termsPage: {
      eyebrow: 'Legal / Terms & Conditions',
      title: 'Terms & Conditions',
      lastUpdated: 'Last updated: November 2026',
      intro:
        'Welcome to Ulagu (உலகு). By accessing this website or joining our beta waitlist, you agree to these Terms & Conditions. Please read them carefully.',
      sections: [
        {
          number: '01',
          heading: 'Independent Initiative',
          paragraphs: [
            'Ulagu is operated by Ulagu Knowledge Private Limited (under incorporation), based in Chennai, Tamil Nadu, India.',
            'Ulagu is an independent educational and civic-knowledge initiative. It is not affiliated with, endorsed by, or operated by the Government of India or any state government.',
          ],
        },
        {
          number: '02',
          heading: 'General Information, Not Legal Advice',
          paragraphs: [
            'The guides, Constitution summaries, My Rights (நான் யார்?) explanations, and public-service walkthroughs shared by Ulagu are for general educational and informational purposes only.',
            'Content on Ulagu does not constitute formal legal advice, representation, or a substitute for consulting a qualified advocate or official government department. Always verify current eligibility criteria and procedures on official government portals.',
          ],
        },
        {
          number: '03',
          heading: 'Waitlist & Beta Schedule',
          paragraphs: [
            'Beta testing for the Ulagu app is scheduled to start on 1 December 2026, followed by our planned public launch on Google Play on 8 February 2027.',
            'Joining the waitlist lets us notify you by email when beta access or the public release opens. Waitlist registration does not create a paid subscription or guarantee immediate access.',
          ],
        },
        {
          number: '04',
          heading: 'Acceptable Use',
          paragraphs: [
            'You agree to use the Ulagu website lawfully and respectfully. You must not attempt to disrupt the site, submit automated spam to our waitlist form, or misrepresent Ulagu content as an official government document.',
          ],
        },
        {
          number: '05',
          heading: 'Intellectual Property',
          paragraphs: [
            'The Ulagu name, logo, original Tamil and English educational copy, illustrations, and interactive interface are the property of Ulagu Knowledge Private Limited (under incorporation). Public statutory texts such as the Constitution of India remain public domain.',
          ],
        },
        {
          number: '06',
          heading: 'Limitation of Liability & Updates',
          paragraphs: [
            'While we work carefully to keep information clear and accurate, government schemes, deadlines, and rules change periodically. Ulagu is provided "as is" without warranties of completeness or uninterrupted availability.',
            'We may update these Terms & Conditions as the app moves through beta and launch. Questions can be sent anytime to ulagu2026@gmail.com.',
          ],
        },
      ],
    },
    privacyPage: {
      eyebrow: 'Legal / Privacy Policy',
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: November 2026',
      intro:
        'Your trust matters to us. This Privacy Policy explains what limited information Ulagu (உலகு) collects on this website, how it is used, and how you can control or delete it.',
      sections: [
        {
          number: '01',
          heading: 'Information We Collect',
          paragraphs: [
            'When you join the waitlist, we collect only two pieces of information: your email address and your selected language preference (English or Tamil).',
            'We also store your language choice locally in your browser (localStorage under the key "ulagu-language") so the site remembers whether you prefer English or Tamil on your next visit.',
          ],
        },
        {
          number: '02',
          heading: 'How We Use Your Information',
          paragraphs: [
            'Your email address and language preference are used solely to send you announcements and invitations regarding Ulagu beta testing (from 1 December 2026) and the Google Play launch (8 February 2027) in the language you prefer.',
            'We never sell, rent, or trade your email address with advertisers, data brokers, or unrelated third parties.',
          ],
        },
        {
          number: '03',
          heading: 'Waitlist Processing & Security',
          paragraphs: [
            'Waitlist submissions are currently recorded through a secure Google Form managed by the Ulagu team (ulagu2026@gmail.com) until the full Ulagu backend launches.',
            'We do not use invasive tracking cookies or third-party behavioral ad pixels on this landing page.',
          ],
        },
        {
          number: '04',
          heading: 'Your Rights & Data Deletion',
          paragraphs: [
            'You can opt out of waitlist emails or ask us to permanently delete your email address at any time by writing from that address to ulagu2026@gmail.com.',
            'We will process deletion requests promptly and confirm once your details have been removed.',
          ],
        },
        {
          number: '05',
          heading: 'Changes & Contact',
          paragraphs: [
            'As Ulagu launches user accounts and interactive features in the app, we will update this Privacy Policy to describe any new optional features clearly.',
            'For any privacy questions, contact Ulagu Knowledge Private Limited (under incorporation), Chennai, at ulagu2026@gmail.com.',
          ],
        },
      ],
    },
    deletePage: {
      eyebrow: 'Account & Data / Deletion Request',
      title: 'Delete your account or waitlist data',
      lastUpdated: 'Last updated: November 2026',
      intro:
        'Ulagu user accounts are not open yet while the app is in pre-beta. However, if you signed up for our waitlist, you can request immediate removal of your data.',
      sections: [
        {
          number: '01',
          heading: 'How to Remove Your Waitlist Email',
          paragraphs: [
            'Use the verification form below to check if your email ID is stored in our backend and permanently delete it immediately, or send an email to ulagu2026@gmail.com with the subject "Delete waitlist data".',
            'Once verified, we permanently remove your hashed identifier and language preference record from our store.',
          ],
        },
        {
          number: '02',
          heading: 'Clearing Local Browser Preference',
          paragraphs: [
            'The website only saves your chosen display language (English or Tamil) in your browser local storage. Clearing site data in your browser settings removes it immediately.',
          ],
        },
      ],
    },
    deleteForm: {
      heading: 'Verify & delete your ID',
      description:
        'Enter your registered email ID below and click Check ID. The Delete button will only be enabled if your ID is found in our backend.',
      inputLabel: 'Registered Email ID',
      inputPlaceholder: 'you@example.com',
      checkButton: 'Check ID',
      checkingButton: 'Checking...',
      deleteButton: 'Delete account data',
      deletingButton: 'Deleting...',
      invalidEmail: 'Please enter a valid email ID.',
      notFound: 'This ID is not there in our records.',
      verifiedFound:
        'ID verified in our backend. The Delete button is now enabled.',
      deletedSuccess:
        'Your ID has been permanently deleted from our backend records.',
      requestError:
        'Unable to verify or delete right now. Please try again later.',
    },
    loginPage: {
      eyebrowLeft: 'RIGHTS • AWARENESS • EDUCATION',
      heroLine1: 'Your Rights. Your Voice.',
      heroLine2: 'Your World.',
      heroSubtitle:
        'Discover your rights, explore real-world situations, and make informed decisions.',
      cardRightsTitle: 'Know Your Rights',
      cardRightsSub: 'Access guides',
      cardSituationsTitle: 'Explore Situations',
      cardSituationsSub: 'Case-based learning',
      cardLearnTitle: 'Learn & Grow',
      cardLearnSub: 'Quiz and insights',
      copyright: '© 2026 ULAGU. ALL RIGHTS RESERVED.',
      welcomeBack: 'WELCOME BACK',
      formTitle: 'Continue your journey with Ulagu.',
      formSubtitle:
        'Sign in to continue exploring rights, awareness, and learning resources.',
      emailLabel: 'Email address',
      emailPlaceholder: 'name@ulagu.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Password',
      showPassword: 'Show',
      hidePassword: 'Hide',
      rememberMe: 'Remember me',
      forgotPassword: 'Forgot password?',
      signIn: 'Sign In',
      signingIn: 'Signing in...',
      newToUlagu: 'New to Ulagu?',
      createAccount: 'Create an account.',
      backToLanding: 'Back to home',
      registerEyebrow: 'GET STARTED',
      registerTitle: 'Create your Ulagu account.',
      registerSubtitle:
        'Register first to explore rights, awareness, and learning resources.',
      nameLabel: 'Full name',
      namePlaceholder: 'Your full name',
      roleLabel: 'Account role',
      roleUser: 'Normal User',
      roleAdmin: 'Admin',
      createAccountBtn: 'Create Account',
      creatingAccountBtn: 'Creating account...',
      alreadyHaveAccount: 'Already have an account?',
      signInLink: 'Sign in.',
    },
  },
  ta: {
    brandEnglish: 'Ulagu',
    brandTamil: 'உலகு',
    navFeatures: 'உலகுவில் என்ன உள்ளது?',
    navHow: 'இது எப்படி செயல்படுகிறது',
    navTeam: 'குழு',
    navLogin: 'உள்நுழைக',
    joinWaitlist: 'காத்திருப்புப் பட்டியலில் சேருங்கள்',
    themeSwitchLabel: 'தீம் மாற்று',
    lightTheme: 'வெளிர் தீம்',
    darkTheme: 'இருள் தீம்',
    menuOpen: 'வழிசெலுத்தல் பட்டியைத் திறக்கவும்',
    menuClose: 'வழிசெலுத்தல் பட்டியை மூடவும்',
    heroPill: 'ஒவ்வொரு இந்தியருக்கும் இலவச அறிவு',
    heroTitle:
      'உங்கள் உரிமைகளை அறியுங்கள். எதையும் கற்றுக்கொள்ளுங்கள். நீங்களே தீர்வு காணுங்கள்.',
    heroTitleLines: [
      'உங்கள் உரிமைகளை அறியுங்கள்.',
      'எதையும் கற்றுக்கொள்ளுங்கள்.',
      'நீங்களே தீர்வு காணுங்கள்.',
    ],
    heroTamilLine: 'உங்கள் உரிமைகள். உங்கள் மொழியில்.',
    heroParagraph:
      'அரசுத் திட்டங்கள், அரசியலமைப்பு மற்றும் அன்றாடப் பிரச்சினைகளை எளிய பாடங்கள், விளையாட்டுகள், படிப்படியான வழிகாட்டிகளாகத் தமிழிலும் ஆங்கிலத்திலும் உலகு வழங்குகிறது.',
    seeInside: 'உள்ளடக்கத்தைப் பாருங்கள்',
    rightsLabel: 'என் உரிமைகள் · நான் யார்?',
    rightsTitle: 'ஆறு அடிப்படை உரிமைகள் — எளிய மொழியில்',
    rightsList: [
      {
        number: '01',
        title: 'சமத்துவ உரிமை',
        articles: 'பிரிவுகள் 14–18',
        summary:
          'சட்டத்தின் முன் அனைவரும் சமம். மதம், இனம், சாதி, பாலினம் அல்லது பிறப்பிடம் அடிப்படையில் பாகுபாடு காட்டக்கூடாது.',
      },
      {
        number: '02',
        title: 'சுதந்திர உரிமை',
        articles: 'பிரிவுகள் 19–22',
        summary:
          'பேச்சு சுதந்திரம், அமைதியான கூட்டம், இந்தியா முழுவதும் நடமாடும் சுதந்திரம், தனிநபர் உரிமை மற்றும் கல்வி உரிமையைப் பாதுகாக்கிறது.',
      },
      {
        number: '03',
        title: 'சுரண்டலுக்கு எதிரான உரிமை',
        articles: 'பிரிவுகள் 23–24',
        summary:
          'கட்டாய உழைப்பு, மனித கடத்தல் மற்றும் 14 வயதுக்குட்பட்ட குழந்தைகளை அபாயகரமான பணிகளில் ஈடுபடுத்துவதைத் தடை செய்கிறது.',
      },
      {
        number: '04',
        title: 'மதச் சுதந்திர உரிமை',
        articles: 'பிரிவுகள் 25–28',
        summary:
          'ஒவ்வொரு நபரும் தம் நம்பிக்கையை அமைதியாகப் பின்பற்றவும் வெளிப்படுத்தவும் பரப்பவும் சுதந்திரம் அளிக்கிறது.',
      },
      {
        number: '05',
        title: 'கலாச்சார மற்றும் கல்வி உரிமைகள்',
        articles: 'பிரிவுகள் 29–30',
        summary:
          'தனித்துவமான மொழி, எழுத்து மற்றும் பண்பாட்டைப் பாதுகாக்கவும் கல்வி நிறுவனங்களை நடத்தவும் சமூகங்களுக்கு உரிமை அளிக்கிறது.',
      },
      {
        number: '06',
        title: 'அரசியலமைப்பு வழித் தீர்வுகளைப் பெறும் உரிமை',
        articles: 'பிரிவு 32',
        summary:
          'அடிப்படை உரிமைகள் மீறப்பட்டால், ஒவ்வொரு குடிமகனும் நேரடியாக நீதிமன்றத்தை அணுகி நீதி பெற வழிவகை செய்கிறது.',
      },
    ],
    featuresTitle: 'உலகுவில் என்ன உள்ளது',
    featuresSubtitle: 'நிஜ வாழ்க்கைச் சூழல்களை மையமாகக் கொண்ட ஒரே செயலி.',
    featuresList: [
      {
        number: '01',
        title: 'விளையாட்டுகள் மூலம் கற்கலாம்',
        text: 'கருத்துகளை நினைவில் நிறுத்தும் வினாடி வினாக்கள், சவால்கள், அசைவூட்டப் பாடங்கள்.',
      },
      {
        number: '02',
        title: 'பிரச்சினைக்குத் தீர்வு காணுங்கள்',
        text: 'உங்கள் சிக்கலைத் தேடி விடையைக் கண்டறியுங்கள்; அல்லது அதைக் கண்டுபிடிக்க வேண்டிய இடத்தை அறியுங்கள்.',
      },
      {
        number: '03',
        title: 'அரசுச் சேவை வழிகாட்டிகள்',
        text: 'நீங்களே பெறக்கூடிய திட்டங்கள், சான்றிதழ்கள், விண்ணப்பங்களுக்கான படிப்படியான உதவி.',
      },
      {
        number: '04',
        title: 'தினசரி சவால்கள்',
        text: 'XP புள்ளிகளைப் பெற்று, தொடர்ச்சியை உருவாக்கி, தினமும் கொஞ்சம் கற்றுக்கொள்ளுங்கள்.',
      },
      {
        number: '05',
        title: 'என் உரிமைகள் · நான் யார்?',
        text: 'நிஜ வாழ்க்கைச் சூழல்கள் மூலம் இந்திய அரசியலமைப்பை அறியுங்கள். உதவி எண்களும் உரிமைகள் வினாடி வினாவும், சிக்கல் நேரத்தில் என்ன செய்ய வேண்டும் என்பதைப் புரியவைக்கும்.',
        wide: true,
        tamilTitle: true,
      },
    ],
    howTitle: 'இது எப்படி செயல்படுகிறது',
    phasesList: [
      {
        number: '01',
        title: 'உங்கள் பிரச்சினையை உலகுவிடம் சொல்லுங்கள்',
        text: 'தமிழிலோ ஆங்கிலத்திலோ, நீங்கள் பேசுவது போலவே தட்டச்சு செய்யுங்கள்.',
      },
      {
        number: '02',
        title: 'எளிய படிகளைப் பின்பற்றுங்கள்',
        text: 'தெளிவான வழிகாட்டி, பாடம் அல்லது நீங்கள் கோரக்கூடிய உரிமையைப் பெறுங்கள்.',
      },
      {
        number: '03',
        title: 'நீங்களே செய்து பாருங்கள்',
        text: 'சிறிய வேலைகளை நீங்களே செய்து, பெரிய உதவிகளுக்கு எங்கு செல்ல வேண்டும் என்பதை அறியுங்கள்.',
      },
    ],
    teamTitle: 'உலகுவின் பின்னால் இருக்கும் மனிதர்கள்',
    teamList: [
      {
        name: 'Arun Prakash V',
        role: 'நிறுவனர் மற்றும் தலைவர்',
        bio: 'பொதுமக்களுக்கான இலவச அறிவுச் செயலி என்ற அடிப்படை யோசனையை உருவாக்கி, அதன் தொலைநோக்கை வழிநடத்துகிறார்.',
      },
      {
        name: 'Durai Raj N',
        role: 'இணை நிறுவனர் மற்றும் நிர்வாக இயக்குநர்',
        bio: 'இந்த யோசனையை ஒரு தயாரிப்பாக உருவாக்கி, என் உரிமைகள் (நான் யார்?) போன்ற அம்சங்களைச் சேர்த்து, அதன் செயல்திசையை வழிநடத்துகிறார்.',
      },
    ],
    comingSoonLabel: 'விரைவில்',
    comingSoonTitle: 'உலகு விரைவில் வருகிறது',
    posterIndiaAlt:
      'உலகு விரைவில் சுவரொட்டி: ஒளிரும் இந்திய வரைபடத்தின் முன் கைபேசியில் உலகு செயலி',
    posterGlobeAlt:
      'உலகு விரைவில் சுவரொட்டி: ஒளிரும் உலக உருண்டையைக் காட்டும் கைபேசி',
    joinTitle: 'உலகுவை முதலில் முயற்சிப்பவர்களில் ஒருவராகுங்கள்',
    joinTitleLines: [
      'உலகுவை முதலில்',
      'முயற்சிப்பவர்களில் ஒருவராகுங்கள்',
    ],
    joinText:
      'பீட்டா சோதனை 2026 டிசம்பர் 1 அன்று தொடங்குகிறது; செயலி 2027 பிப்ரவரி 8 அன்று Google Play-ல் வெளியாகிறது. தயாரானதும் தெரிவிக்க, காத்திருப்புப் பட்டியலில் சேருங்கள்.',
    emailLabel: 'மின்னஞ்சல் முகவரி',
    emailPlaceholder: 'you@example.com',
    submitWaitlist: 'காத்திருப்புப் பட்டியலில் சேருங்கள்',
    submittingWaitlist: 'சேர்க்கப்படுகிறது...',
    consentPrefix:
      'உலகு பீட்டா மற்றும் வெளியீடு பற்றிய மின்னஞ்சல்களைப் பெற ஒப்புக்கொள்கிறேன். ',
    consentLinkText: 'தனியுரிமைக் கொள்கை',
    consentSuffix: 'யைப் பாருங்கள்.',
    consentMissing: 'மின்னஞ்சல் பெற ஒப்புக்கொள்ள, பெட்டியைத் தேர்வு செய்யுங்கள்.',
    waitlistSuccess:
      'நீங்கள் பட்டியலில் சேர்ந்துவிட்டீர்கள். உலகு தயாரானதும் தொடர்புகொள்வோம்.',
    waitlistNotConfigured:
      'காத்திருப்புப் பட்டியல் விரைவில் திறக்கும். அதுவரை ulagu2026@gmail.com-க்கு எழுதுங்கள்.',
    waitlistError:
      'இப்போது காத்திருப்புப் பட்டியலில் சேர்க்க முடியவில்லை. பின்னர் மீண்டும் முயற்சிக்கவும்.',
    waitlistInvalidEmail: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
    footerDescription:
      'உங்கள் உரிமைகள் மற்றும் பொதுச் சேவைகளைப் புரிந்துகொள்ள உலகு பொதுத் தகவல்களை வழங்குகிறது. இது சட்ட ஆலோசனை அல்ல.',
    termsLink: 'விதிமுறைகள் மற்றும் நிபந்தனைகள்',
    privacyLink: 'தனியுரிமைக் கொள்கை',
    deleteLink: 'கணக்கை நீக்க',
    footerLegal:
      '© 2026 உலகு நாலெட்ஜ் பிரைவேட் லிமிடெட் (பதிவு நடைபெறுகிறது), சென்னை. உலகு ஒரு தனியார் முயற்சி; இது அரசு செயலி அல்ல.',
    backToTop: 'மேலே செல்ல',
    backToHome: 'முகப்புக்குத் திரும்பு',
    languageSelector: 'மொழித் தேர்வு',
    english: 'ஆங்கிலம்',
    tamil: 'தமிழ்',
    navLabel: 'முதன்மை வழிசெலுத்தல்',
    termsPage: {
      eyebrow: 'சட்டத் தகவல்கள் / விதிமுறைகள்',
      title: 'விதிமுறைகள் மற்றும் நிபந்தனைகள்',
      lastUpdated: 'கடைசியாகப் புதுப்பிக்கப்பட்டது: நவம்பர் 2026',
      intro:
        'உலகு (Ulagu) தளத்திற்கு நல்வரவு. இந்த இணையதளத்தைப் பயன்படுத்துவதன் மூலமோ பீட்டா காத்திருப்புப் பட்டியலில் சேருவதன் மூலமோ கீழ்க்கண்ட விதிமுறைகள் மற்றும் நிபந்தனைகளுக்கு ஒப்புக்கொள்கிறீர்கள்.',
      sections: [
        {
          number: '01',
          heading: 'சுயாதீன முயற்சி',
          paragraphs: [
            'உலகு (Ulagu), சென்னை, தமிழ்நாட்டில் அமைந்துள்ள உலகு நாலெட்ஜ் பிரைவேட் லிமிடெட் (பதிவு நடைபெறுகிறது) நிறுவனத்தால் நடத்தப்படுகிறது.',
            'உலகு ஒரு சுயாதீனக் கல்வி மற்றும் குடிமை அறிவு முயற்சியாகும். இது இந்திய அரசுடனோ அல்லது எந்த மாநில அரசுடனோ இணைக்கப்பட்டதல்ல; இது அரசுச் செயலி அல்ல.',
          ],
        },
        {
          number: '02',
          heading: 'பொதுத் தகவல் மட்டுமே — சட்ட ஆலோசனை அல்ல',
          paragraphs: [
            'உலகுவில் வழங்கப்படும் வழிகாட்டிகள், அரசியலமைப்பு விளக்கங்கள், என் உரிமைகள் (நான் யார்?) தகவல்கள் மற்றும் அரசுத் திட்டப் படிகள் பொதுவான கல்வி மற்றும் விழிப்புணர்வுக்காக மட்டுமே.',
            'இவை சட்ட ஆலோசனையாகவோ வழக்குரைஞரின் ஆலோசனைக்கு மாற்றாகவோ கருதப்படக் கூடாது. விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ அரசுத் தளங்களில் தற்போதைய விதிகளைச் சரிபார்க்கவும்.',
          ],
        },
        {
          number: '03',
          heading: 'காத்திருப்புப் பட்டியல் மற்றும் பீட்டா வெளியீடு',
          paragraphs: [
            'உலகு செயலியின் பீட்டா சோதனை 2026 டிசம்பர் 1 அன்று தொடங்கவும், Google Play பொது வெளியீடு 2027 பிப்ரவரி 8 அன்று நடைபெறவும் திட்டமிடப்பட்டுள்ளது.',
            'காத்திருப்புப் பட்டியலில் சேருவது வெளியீட்டு அறிவிப்புகளை மின்னஞ்சலில் பெறுவதற்காக மட்டுமே; இது கட்டணச் சந்தாவோ உடனடி அணுகலுக்கான உத்தரவாதமோ அல்ல.',
          ],
        },
        {
          number: '04',
          heading: 'சரியான பயன்பாடு',
          paragraphs: [
            'இந்தத் தளத்தைச் சட்டப்பூர்வமாகவும் பொறுப்புடனும் பயன்படுத்த வேண்டும். காத்திருப்புப் பட்டியலில் தானியங்கி ஸ்பேம் அனுப்புவதோ, தளத்தின் செயல்பாட்டுக்கு இடையூறு செய்வதோ, உலகு தகவல்களை அதிகாரப்பூர்வ அரசு ஆவணமாகக் காட்டுவதோ அனுமதிக்கப்படாது.',
          ],
        },
        {
          number: '05',
          heading: 'அறிவுசார் சொத்துரிமை',
          paragraphs: [
            'உலகு பெயர், சின்னம், தமிழ் மற்றும் ஆங்கிலப் பாடங்கள், வடிவமைப்புகள் ஆகியவை உலகு நாலெட்ஜ் பிரைவேட் லிமிடெட் (பதிவு நடைபெறுகிறது) நிறுவனத்திற்கு உரியவை. இந்திய அரசியலமைப்பு போன்ற பொதுச் சட்ட உரைகள் பொது உடமையாகவே தொடர்கின்றன.',
          ],
        },
        {
          number: '06',
          heading: 'பொறுப்பு வரம்பு மற்றும் மாற்றங்கள்',
          paragraphs: [
            'அரசுத் திட்டங்களும் விதிகளும் அவ்வப்போது மாறக்கூடும் என்பதால், தகவல்கள் "உள்ளபடியே" வழங்கப்படுகின்றன. இந்த விதிமுறைகளில் தேவைப்படும் போது மாற்றங்கள் செய்யப்படலாம்.',
            'சந்தேகங்களுக்கு ulagu2026@gmail.com என்ற மின்னஞ்சலில் தொடர்பு கொள்ளலாம்.',
          ],
        },
      ],
    },
    privacyPage: {
      eyebrow: 'சட்டத் தகவல்கள் / தனியுரிமைக் கொள்கை',
      title: 'தனியுரிமைக் கொள்கை',
      lastUpdated: 'கடைசியாகப் புதுப்பிக்கப்பட்டது: நவம்பர் 2026',
      intro:
        'உங்கள் நம்பிக்கை எங்களுக்கு முக்கியம். இந்த இணையதளத்தில் உலகு என்ன தகவல்களைச் சேகரிக்கிறது, எப்படிப் பயன்படுத்துகிறது, அவற்றை எப்படி நீக்கலாம் என்பதை இக்கொள்கை விளக்குகிறது.',
      sections: [
        {
          number: '01',
          heading: 'நாங்கள் சேகரிக்கும் தகவல்கள்',
          paragraphs: [
            'நீங்கள் காத்திருப்புப் பட்டியலில் சேரும்போது, உங்கள் மின்னஞ்சல் முகவரி மற்றும் நீங்கள் தேர்ந்தெடுத்த மொழி (தமிழ் அல்லது ஆங்கிலம்) ஆகிய இரண்டை மட்டுமே சேகரிக்கிறோம்.',
            'கூடுதலாக, உங்கள் விருப்ப மொழியை நினைவில் வைத்திருக்க உங்கள் உலாவியில் ("ulagu-language" localStorage) மட்டுமே ஒரு பதிவு சேமிக்கப்படுகிறது.',
          ],
        },
        {
          number: '02',
          heading: 'தகவல்களைப் பயன்படுத்தும் விதம்',
          paragraphs: [
            '2026 டிசம்பர் 1 பீட்டா சோதனை மற்றும் 2027 பிப்ரவரி 8 Google Play வெளியீடு பற்றிய அறிவிப்புகளை நீங்கள் தேர்ந்தெடுத்த மொழியில் அனுப்ப மட்டுமே உங்கள் மின்னஞ்சல் பயன்படுத்தப்படும்.',
            'உங்கள் மின்னஞ்சலை விளம்பரதாரர்களுக்கோ மூன்றாம் தரப்பினருக்கோ ஒருபோதும் விற்கவோ பகிரவோ மாட்டோம்.',
          ],
        },
        {
          number: '03',
          heading: 'தரவு சேமிப்பு மற்றும் பாதுகாப்பு',
          paragraphs: [
            'முழுமையான உலகு சேவையகம் தொடங்கும் வரை, காத்திருப்புப் பட்டியல் பதிவுகள் உலகு குழு (ulagu2026@gmail.com) நிர்வகிக்கும் பாதுகாப்பான Google Form வழியாகச் சேமிக்கப்படுகின்றன.',
            'இந்தத் தளத்தில் மூன்றாம் தரப்பு கண்காணிப்பு குக்கீகளோ விளம்பர டிராக்கர்களோ பயன்படுத்தப்படவில்லை.',
          ],
        },
        {
          number: '04',
          heading: 'உங்கள் உரிமைகள் மற்றும் தரவு நீக்கம்',
          paragraphs: [
            'காத்திருப்புப் பட்டியல் மின்னஞ்சல்களை நிறுத்தவோ உங்கள் மின்னஞ்சலை முழுமையாக நீக்கவோ எப்போது வேண்டுமானாலும் அதே மின்னஞ்சலில் இருந்து ulagu2026@gmail.com-க்கு எழுதலாம்.',
            'கோரிக்கை பெற்றவுடன் உங்கள் தகவல்கள் உடனடியாக நீக்கப்பட்டு உறுதிப்படுத்தப்படும்.',
          ],
        },
        {
          number: '05',
          heading: 'தொடர்புக்கு',
          paragraphs: [
            'செயலி வெளியான பிறகு புதிய கணக்கு அம்சங்கள் சேர்க்கப்படும்போது இக்கொள்கை புதுப்பிக்கப்படும்.',
            'தனியுரிமை தொடர்பான கேள்விகளுக்கு: உலகு நாலெட்ஜ் பிரைவேட் லிமிடெட் (பதிவு நடைபெறுகிறது), சென்னை — ulagu2026@gmail.com.',
          ],
        },
      ],
    },
    deletePage: {
      eyebrow: 'கணக்கு & தரவு / நீக்கக் கோரிக்கை',
      title: 'கணக்கு மற்றும் தரவு நீக்கம்',
      lastUpdated: 'கடைசியாகப் புதுப்பிக்கப்பட்டது: நவம்பர் 2026',
      intro:
        'உலகு செயலி இன்னும் பீட்டாவுக்கு முந்தைய நிலையில் உள்ளதால் பயனர் கணக்குகள் இன்னும் தொடங்கப்படவில்லை. காத்திருப்புப் பட்டியலில் சேர்ந்திருந்தால் உங்கள் தரவை உடனடியாக நீக்கலாம்.',
      sections: [
        {
          number: '01',
          heading: 'காத்திருப்புப் பட்டியல் மின்னஞ்சலை நீக்க',
          paragraphs: [
            'கீழே உள்ள சரிபார்ப்புப் படிவத்தில் உங்கள் மின்னஞ்சல் ID உள்ளதா எனச் சரிபார்த்து உடனடியாக நீக்கலாம், அல்லது "Delete waitlist data" என்ற தலைப்புடன் ulagu2026@gmail.com-க்கு மின்னஞ்சல் அனுப்பலாம்.',
            'சரிபார்த்த பிறகு உங்கள் பதிவு மற்றும் மொழித் தேர்வு முழுமையாக நீக்கப்படும்.',
          ],
        },
        {
          number: '02',
          heading: 'உலாவி சேமிப்பை நீக்க',
          paragraphs: [
            'இந்தத் தளம் உங்கள் மொழித் தேர்வை (தமிழ்/ஆங்கிலம்) மட்டுமே உலாவியில் சேமிக்கிறது. உலாவி அமைப்புகளில் site data-ஐ அழிப்பதன் மூலம் இதை உடனே நீக்கலாம்.',
          ],
        },
      ],
    },
    deleteForm: {
      heading: 'உங்கள் ID-ஐ சரிபார்த்து நீக்கவும்',
      description:
        'கீழே உங்கள் மின்னஞ்சல் ID-ஐ உள்ளிட்டு சரிபார்க்கவும். எங்கள் பின்தளத்தில் (backend) உங்கள் ID இருந்தால் மட்டுமே நீக்கு பொத்தான் செயல்படும்.',
      inputLabel: 'பதிவு செய்த மின்னஞ்சல் ID',
      inputPlaceholder: 'you@example.com',
      checkButton: 'ID சரிபார்',
      checkingButton: 'சரிபார்க்கிறது...',
      deleteButton: 'கணக்குத் தரவை நீக்கு',
      deletingButton: 'நீக்கப்படுகிறது...',
      invalidEmail: 'சரியான மின்னஞ்சல் ID-ஐ உள்ளிடவும்.',
      notFound: 'இந்த ID எங்கள் பதிவுகளில் இல்லை.',
      verifiedFound:
        'உங்கள் ID பின்தளத்தில் சரிபார்க்கப்பட்டது. இப்போது நீக்கு பொத்தான் இயக்கப்பட்டுள்ளது.',
      deletedSuccess:
        'உங்கள் ID எங்கள் பதிவுகளிலிருந்து நிரந்தரமாக நீக்கப்பட்டது.',
      requestError:
        'இப்போது சரிபார்க்கவோ நீக்கவோ முடியவில்லை. பின்னர் மீண்டும் முயற்சிக்கவும்.',
    },
    loginPage: {
      eyebrowLeft: 'உரிமைகள் • விழிப்புணர்வு • கல்வி',
      heroLine1: 'உங்கள் உரிமைகள். உங்கள் குரல்.',
      heroLine2: 'உங்கள் உலகம்.',
      heroSubtitle:
        'உங்கள் உரிமைகளை அறிந்து, நிஜ வாழ்க்கை சூழல்களை ஆராய்ந்து, சரியான முடிவுகளை எடுங்கள்.',
      cardRightsTitle: 'உரிமைகளை அறியுங்கள்',
      cardRightsSub: 'வழிகாட்டிகள்',
      cardSituationsTitle: 'சூழல்களை ஆராயுங்கள்',
      cardSituationsSub: 'நிகழ்வு சார்ந்த கற்றல்',
      cardLearnTitle: 'கற்று வளருங்கள்',
      cardLearnSub: 'வினாடி வினா & தகவல்கள்',
      copyright: '© 2026 ULAGU. ALL RIGHTS RESERVED.',
      welcomeBack: 'மீண்டும் வருக',
      formTitle: 'உலகுவுடன் உங்கள் பயணத்தைத் தொடருங்கள்.',
      formSubtitle:
        'உரிமைகள், விழிப்புணர்வு மற்றும் கற்றல் வளங்களைத் தொடர்ந்து ஆராய உள்நுழையவும்.',
      emailLabel: 'மின்னஞ்சல் முகவரி',
      emailPlaceholder: 'name@ulagu.com',
      passwordLabel: 'கடவுச்சொல்',
      passwordPlaceholder: 'கடவுச்சொல்',
      showPassword: 'காட்டு',
      hidePassword: 'மறை',
      rememberMe: 'என்னை நினைவில் கொள்',
      forgotPassword: 'கடவுச்சொல் மறந்ததா?',
      signIn: 'உள்நுழைக',
      signingIn: 'உள்நுழைகிறது...',
      newToUlagu: 'உலகுவில் புதியவரா?',
      createAccount: 'கணக்கை உருவாக்கவும்.',
      backToLanding: 'முகப்புக்குத் திரும்பு',
      registerEyebrow: 'தொடங்குங்கள்',
      registerTitle: 'உங்கள் உலகு கணக்கை உருவாக்குங்கள்.',
      registerSubtitle:
        'உரிமைகள், விழிப்புணர்வு மற்றும் கற்றல் வளங்களை அணுக முதலில் பதிவு செய்யுங்கள்.',
      nameLabel: 'முழுப் பெயர்',
      namePlaceholder: 'உங்கள் முழுப் பெயர்',
      roleLabel: 'கணக்கு வகை',
      roleUser: 'சாதாரண பயனர்',
      roleAdmin: 'நிர்வாகி (Admin)',
      createAccountBtn: 'கணக்கை உருவாக்கு',
      creatingAccountBtn: 'உருவாக்குகிறது...',
      alreadyHaveAccount: 'ஏற்கனவே கணக்கு உள்ளதா?',
      signInLink: 'உள்நுழையவும்.',
    },
  },
};
