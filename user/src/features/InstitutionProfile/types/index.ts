import { FieldPath } from 'react-hook-form';

export type HeaderType = {
  id: number;
  header_code: string;
  header_category: string;
};

export type SiteHeaderType = {
  site_title: string;
  site_content: string;
};

export type GalleryType = {
  id: number;
  image: string;
  title: string;
  description: string;
  entity_id: number;
  entity_type: string;
};

export type CollegeDetailType = {
  id: number;
  name: string;
  address: string;
  description: string;
  university?: string;
  estd_date: string;
  logo: string;
  contact_no: string;
  website_url?: string;
  cover_image?: string;
  view_count?: number;
  brochure?: string;
  overall_average: number;
  ratings?: string;
  views?: number;
  is_claimed?: boolean;
  bookmark_id: number;
  slug: string;
};

export type QuestionAnswerType = {
  id: number;
  ask_text: string;
  answer_text: string;
  ask_user: string;
  answer_user: string;
  entity_id: number;
  entity_type: string;
  ask_user_profile_picture: string;
  ask_user_adderss: string;
  created_at: string;
  updated_at: string;
};

export type NewsArticleType = {
  id: number;
  title: string;
  type: string;
  description: string;
  date: string;
  status: boolean;
  entity_id: number;
  entity_type: string;
  site_title: string;
  site_content: string;
  images: string;
};

export type FAQType = {
  id: number;
  question_text: string;
  answer_text: string;
  entity_id: number;
  entity_type: string;
  site_title: string;
  site_content: string;
};

export type AskQuestionType = {
  ask_text: string;
  slug: string;
  entity_type: string;
};

export type MessageType = {
  id: number;
  message: string;
  designation: string;
  image: string;
  message_title: string;
  message_sub_title: string;
  message_by: string;
};

export type CourseFeeType = {
  id: number;
  course_name: string;
  course_fee?: string;
  course_description: string;
  course: string;
  course_slug: string;
};

export type RatingType = {
  category_averages: CategoryAverageType;
  overall_average: number;
  percentage_average: {
    '5': number;
    '4': number;
    '3': number;
    '2': number;
    '1': number;
  };
};

export type CategoryAverageType = {
  academic_rating: number;
  social_life: number;
  infrastructure: number;
  accommodation: number;
  placement: number;
  faculty: number;
  entity_id: string;
  entity_type: string;
};

export type CourseDetailType = {
  id: number;
  name: string;
  course_level_name: string;
  duration: string;
  examination_type: string;
  university_name: string;
  cover_image: string;
  code: string;
};

export type DescriptionType = {
  title: string;
  description: string;
};

export type CourseType = {
  course_data: CourseDetailType;
  site_title_content: AboutUsType;
  why_this_course: DescriptionType;
  job_prospectus: JobProspectsType[];
  syllabus: [];
  criteria: DescriptionType[];
  faq_data: FAQType;
};

export type JobProspectsType = {
  id: number;
  job_name: string;
  course: number;
  description: string;
};

export type InstitutionParamsType = {
  id?: string;
  entity_type: string;
  slug?: string;
};

export type AboutUsType = {
  message: MessageType;
  site_header_content: SiteHeaderType;
  code: string;
};

export type ArticleDataType = {
  article_details: NewsArticleType[];
  site_header_content: SiteHeaderType;
  code: string;
};

export type ReviewsType = {
  rating_details: RatingType[];
  site_header_content: SiteHeaderType;
  code: string;
};

export type GalleryDataType = {
  gallery_details: GalleryType[];
  site_header_content: SiteHeaderType;
  code: string;
};

export type FAQDataType = {
  faq_details: FAQType[];
  site_header_content: SiteHeaderType;
  code: string;
};

export type QuestionAnswerDataType = {
  // question_answer_data_details?: QuestionAnswerType[];
  site_header_content: SiteHeaderType;
  code: string;
};

export type CollegeProfileType = {
  college_header: HeaderType[];
  college_data: CollegeDetailType;
  about_us: AboutUsType;
  course_fees: CourseFeeType[];
  article_data: ArticleDataType;
  reviews: ReviewsType;
  gallery_data: GalleryDataType;
  faq_data: FAQDataType;
  question_answer_data: QuestionAnswerDataType;
  university_data: [];
};

export type SchoolListType = {
  id: number;
  name: string;
  address: string;
  description: string;
  school_detail: {
    estd_date: string;
    logo: string;
    contact_no: string;
    website_url: string;
    cover_image: string | null;
    view_count: number;
    brochure?: string;
    longitude: number | null;
    latitude: number | null;
  };
  is_featured: boolean;
  universities?: {
    id: number;
    name: string;
  }[];
  courses?: string[];
  programs?: string[];
  slug?: string;
  rating: number;
};

export type CollegeListType = {
  id: number;
  name: string;
  address: string;
  description: string;
  college_detail: {
    estd_date: string;
    logo: string | null;
    contact_no: string;
    website_url: string | null;
    about_us: string;
    cover_image: string | null;
    view_count: number;
    brochure?: string;
  };
  universities?: {
    id: number;
    name: string;
  }[];
  courses?: string[];
  programs?: string[];
  slug?: string;
  rating: number;
};

export type UniversityListType = {
  id: number;
  name: string;
  code: string;
  address: string;
  university_detail: {
    estd_date: string;
    logo: string;
    website_url: string;
    cover_image: string;
    view_count: number;
    brochure?: string;
  };
  is_featured: boolean;
  universities?: {
    id: number;
    name: string;
  }[];
  courses?: string[];
  programs?: string[];
  slug?: string;
  rating: number;
};

export type SyllabusDataType = {
  id: number;
  subject_name: string;
  subject_code: string;
  credit_hour: number;
};

export type SchoolProfileType = {
  school_header: HeaderType[];
  school_data: CollegeDetailType;
  about_us: AboutUsType;
  program: SchoolPrograms[];
  article_data: ArticleDataType;
  gallery_data: GalleryDataType;
};

export type SchoolPrograms = {
  id: number;
  name: string;
  description: string;
  school: string;
};

export type AdmissionType = {
  id: number;
  class_name: string;
  GPA: string;
  minimum_subject_grades: number;
};

export type LocationType = {
  latitude: string;
  longitude: string;
};

export type UniversityProfileType = {
  university_header: HeaderType[];
  university_data: CollegeDetailType;
  about_us: AboutUsType;
  course_fees: CourseFeeType[];
  article_data: ArticleDataType;
  reviews: ReviewsType;
  gallery_data: GalleryDataType;
  faq_data: FAQDataType;
  question_answer_data: QuestionAnswerDataType;
};

export type ViewUpdatesType = {
  entity_id: string;
  entity_type: string;
};

export type SyllabusType = {
  id: number;
  total_credit_hours: string;
  course: number;
  type: string;
  total_level_count: number;
};

export type ScholarshipType = {
  id: number;
  cover_photo: string | null;
  title: string;
  deadline: string;
  description: string;
  is_active: boolean;
  entity_id: number;
  entity_type: string;
  classification_id: number;
  classification_type: string;
  scholarship_request_status: string;
};

export type SectionHeaderContentType = {
  id: number;
  site_title: string;
  site_content: string;
  header_type: string;
};

export type SearchCollegeType = {
  education_level: Record<string, boolean>;
  university: Record<string, boolean>;
  province: Record<string, boolean>;
  district: Record<string, boolean>;
  course: Record<string, boolean>;
  name: string;
};

export type ForumQuestionType = {
  id: number;
  question_text: string;
  image: string;
  created_at: string;
  total_comments: number;
  is_admin_comment: boolean;
  is_deleted: boolean;
  is_locked: boolean;
  is_active: boolean;
  full_name: string;
  profile_picture: string;
  has_liked: boolean;
  bookmark_id: number;
  editable: boolean;
  like_count: number;
};

export type ForumCommentsType = {
  id: number;
  text_content: string;
  is_pinned_comment: boolean;
  created_by: number;
  parent: number;
  replies: ForumCommentsType[];
  created_at: string;
  full_name: string;
  profile_picture: string;
  image: string;
  like_count: number;
  has_liked: boolean;
  editable: boolean;
};

export type ForumCommentPostType = {
  forum_id: number;
  parent?: number;
  text_content: string;
  base64_image?: string;
  image_name?: string;
};

export type CollegeCompareType = {
  college: {
    id: number;
    name: string;
    address: string;
    logo: string;
    rating: number;
    courses: string[];
  };
  courses: {
    id: number;
    course_name: string;
    course_description: string;
    course_fee: string;
    college_name: string;
  }[];
};

export type CourseCompareType = {
  course: {
    id: number;
    name: string;
    code: string;
    university: number;
    duration: string;
    course_level: string;
    examination_type: string;
    cover_image: string;
    university_name: string;
    description: string;
    is_deleted: boolean;
  };
  syllabuses: {
    id: number;
    total_credit_hours: string;
    course: number;
    type: string;
    total_level_count: number;
  }[];
  job_prospectuses: {
    id: number;
    job_name: string;
    course: number;
    description: string;
  }[];
  colleges: {
    id: number;
    course_name: string;
    course_description: string;
    course_fee: string;
    college_name: string;
  }[];
};

export type CourseListType = {
  id: number;
  name: string;
  university_name: string;
  description: string;
  slug: string;
};

export type InstitutionListFilter = {
  university?: FilterType[];
  edu_level?: FilterType[];
  province?: FilterType[];
  district?: FilterType[];
  course?: FilterType[];
};

export type FilterType = {
  id: number;
  name: string;
  slug: string;
  count: number;
};

export type FilterListType = {
  fieldName: FieldPath<SearchCollegeType>;
  dataKey: string;
  hasSearch: boolean;
  searchFieldName: string;
  label: string;
  checkBoxData: { label: string; value: string; sub?: string };
}[];

export type ForumReportParams = {
  report_type: string;
  entity_id: number;
  entity_type: string;
};

export type PostLikeParams = {
  entity_type: string;
  entity_id: number;
};

export type CommentLikeParams = {
  entity_type: string;
  entity_id: number;
  type: 'forum' | 'comment' | 'reply';
  parentId?: number;
  forumId: number;
};

export type CommentEditType = {
  id: number;
  text_content: string;
  base64_image?: string;
  image_name?: string;
  type: 'forum' | 'comment' | 'reply';
  parentId?: number;
  forumId: number;
  image_url?: string;
};

export type ForumEditType = {
  id: number;
  question_text: string;
  base_64_image?: string;
  image_name?: string;
  image_url?: string;
};

export type FieldNameType =
  | `education_level.${string}`
  | `university.${string}`
  | `province.${string}`
  | `district.${string}`
  | `course.${string}`;
