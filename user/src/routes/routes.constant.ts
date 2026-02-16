export interface ProtectedRoutes {
  BASE: string;
  PROFILE: string;
  CHANGEPASSWORD: string;
  MOCK_EXAM: string;
  MOCK_EXAM_LIST: string;
  LIVE_EXAM: string;
  BOOKMARK: string;
  FORGOTPASSWORD: string;
  RESETPASSWORD: string;
  RESULT: string;
  RESULTPREVIEW: string;
  INSTITUTION_FORUMS: string;
  EXAM_INSTRUCTION: string;
  E_LEARNING: string;
  COURSE: string;
  ADMISSION_TEST: string;
  BOOKS: string;
  NOTES: string;
  QUESTION_SETS: string;
  LIVE_CLASSES: string;
  AUDIO_AND_VIDEO: string;
  AUDIO_VIDEO_DETAIL: string;
  FORUMS: string;
  MY_DOUBTS: string;
  generateFullPath(property: keyof ProtectedRoutes): string;
}

export interface PublicRoutes {
  BASE: string;
  LOGIN: string;
  REGISTER: string;
  VERIFICATION: string;
  FORGOTPASSWORD: string;
  RESETPASSWORD: string;
  REVERIFY: string;
  PRIVACY_POLICY: string;
  TERMS_AND_CONDITION: string;
  generateFullPath(property: keyof PublicRoutes): string;
}

export interface InstitutionRoutes {
  BASE: string;
  COLLEGE_PROFILE: string;
  NEWS_AND_ARTICLE: string;
  COURSE: string;
  NEWS_DETAILS: string;
  QUESTION_AND_ANSWER: string;
  GALLERY: string;
  COURSES: string;
  INSTITUTION_LIST: string;
  UNIVERSITY_PROFILE: string;
  SCHOOL_PROFILE: string;
  SCHOLARSHIP: string;
  COURSE_LIST: string;
  generateFullPath(property: keyof InstitutionRoutes): string;
}

interface Routes {
  LANDING: string;
  INSTITUTION: InstitutionRoutes;
  PROTECTED: ProtectedRoutes;
  PUBLIC: PublicRoutes;
}

export const ROUTES: Routes = {
  LANDING: '/',
  INSTITUTION: {
    BASE: '/institution/*',
    INSTITUTION_LIST: '/institution-list/:entity_type/',
    NEWS_AND_ARTICLE: ':entity_type/news-and-article/:slug',
    NEWS_DETAILS: ':entity_type/news-details/:id',
    COLLEGE_PROFILE: '/college/:slug',
    QUESTION_AND_ANSWER: ':entity_type/question-answer/:slug',
    GALLERY: ':entity_type/gallery/:slug',
    COURSES: ':entity_type/courses/:slug',
    COURSE: '/course/:slug',
    UNIVERSITY_PROFILE: '/university/:slug',
    SCHOOL_PROFILE: '/school/:slug',
    SCHOLARSHIP: ':entity_type/scholarship-list/:slug',
    COURSE_LIST: '/courses',
    generateFullPath(property: keyof InstitutionRoutes): string {
      return `${this.BASE.replace('*', '')}${this[property]}`;
    },
  },
  PUBLIC: {
    BASE: '/auth/*',
    LOGIN: 'login',
    REGISTER: 'register',
    FORGOTPASSWORD: 'forgot-password',
    RESETPASSWORD: 'reset-password',
    REVERIFY: 'reverify',
    VERIFICATION: 'verification-code',
    PRIVACY_POLICY: '/privacy-policy',
    TERMS_AND_CONDITION: '/terms-and-condition',
    generateFullPath(property: keyof PublicRoutes): string {
      return `${this.BASE.replace('*', '')}${this[property]}`;
    },
  },
  PROTECTED: {
    BASE: '/app/*',
    PROFILE: 'profile',
    CHANGEPASSWORD: 'change-password',
    FORGOTPASSWORD: 'forgot-password',
    RESETPASSWORD: 'reset-password',
    MOCK_EXAM: 'mock-exam',
    MOCK_EXAM_LIST: 'mock-exam-list',
    BOOKMARK: 'bookmarks',
    LIVE_EXAM: 'live-exam',
    RESULTPREVIEW: 'result-preview',
    RESULT: 'result',
    INSTITUTION_FORUMS: 'forums/:entity_type/:slug',
    EXAM_INSTRUCTION: ':exam/exam-instruction/:id/',
    E_LEARNING: 'e-learning',
    COURSE: 'e-learning/course/:id',
    ADMISSION_TEST: 'e-learning/admission-test/:id',
    BOOKS: 'e-learning/books',
    NOTES: 'e-learning/notes',
    QUESTION_SETS: 'e-learning/question-sets',
    LIVE_CLASSES: 'e-learning/live-classes',
    AUDIO_AND_VIDEO: 'e-learning/audio-video',
    AUDIO_VIDEO_DETAIL: 'e-learning/audio-video-detail/:entity_id/:type/:id',
    FORUMS: 'user-forums',
    MY_DOUBTS: 'my-doubts',
    generateFullPath(property: keyof ProtectedRoutes): string {
      return `${this.BASE.replace('*', '')}${this[property]}`;
    },
  },
};
