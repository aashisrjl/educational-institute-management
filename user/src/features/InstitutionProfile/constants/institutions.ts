export const collegeHeaders = {
  info: 'about_us',
  course_fees: 'course_fees',
  article: 'article_data',
  rating: 'reviews',
  scholarship: 'scholarship',
  gallery: 'gallery_data',
  FAQ: 'faq_data',
  QNA: 'question_answer_data',
  location: 'location',
  '': 'university_data',
};

export const headerTitle = {
  info: 'Institution info',
  course_fees: 'Course and Fees',
  gallery: 'Gallery',
  scholarship: 'Scholarships',
  FAQ: 'FAQ',
  QNA: 'Q&A',
  rating: 'Rating',
  article: 'News and Articles',
  site: 'About Course',
  join: 'Why join',
  syllabus: 'Syllabus',
  job: 'Job Prospects',
  criteria: 'Criteria',
  admission: 'Admission',
  program: 'Program',
  location: 'Location',
};

export const courseHeadersData = [
  {
    id: 10,
    header_code: 'site',
    header_category: 'course',
  },
  {
    id: 11,
    header_code: 'join',
    header_category: 'college',
  },
  {
    id: 12,
    header_code: 'syllabus',
    header_category: 'college',
  },
  {
    id: 13,
    header_code: 'job',
    header_category: 'college',
  },
  {
    id: 14,
    header_code: 'criteria',
    header_category: 'college',
  },
  {
    id: 16,
    header_code: 'FAQ',
    header_category: 'college',
  },
];

export const courseHeaders = {
  site: 'site_title_content',
  join: 'why_this_course',
  syllabus: 'syllabus',
  job: 'job_prospectus',
  criteria: 'criteria',
  FAQ: 'faq_data',
  program: 'Programs',
  admission: 'Admission',
  location: 'Location',
};

export const schoolHeaders = {
  info: 'about_us',
  article: 'article_data',
  program: 'program',
  scholarship: 'scholarship_data',
  gallery: 'gallery_data',
  admission: 'admission',
  location: 'location',
};

export const totalCommentsDisplay = 3;

export const totalRepliesDisplay = 3;

export const forumPagesize = 5;

export enum ClassificationType {
  college = 'course',
  school = 'level',
}

export enum ApplyRequestStatus {
  APPROVED = 'approved',
  REJECTED = 'rejected',
  PENDING = 'pending',
}

export enum ScholarshipApplyStatus {
  APPROVED = 'approved',
  REJECTED = 'rejected',
  PENDING = 'pending',
  UNAPPLIED = 'unapplied',
}

export const scholarshipApplyText = {
  appproved: 'Approved',
  rejected: 'Rejected',
  pending: 'Applied',
};

export enum reportStatus {
  SCAM = 'Scam',
  ABUSE = 'Abuse',
  SPAM = 'Spam',
  OTHER = 'Other',
}

export const reportText = {
  SPAM: 'Spam - Unwanted or repetitive messages.',
  SCAM: 'Scam - Deceptive or misleading content.',
  ABUSE: 'Abuse - Threatening, bullying, or harmful content.',
  OTHER: 'Other',
};
