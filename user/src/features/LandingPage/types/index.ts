import { Control, FieldValues } from 'react-hook-form';

export type SearchBarProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues, unknown>;
};

export type SearchForm = {
  entity_type?: string;
  name?: string;
};

export type EducationComponentsProps = {
  location: string;
  ratings: string;
  reviews?: string;
  courses: string[];
  name?: string;
};

export type CollegeDataTypes = {
  bannerImage?: string;
  logo: string;
  name: string;
  address: string;
  rating: string;
  reviews: string;
  courses: string[];
};

export type ExploreCardProps = {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  buttonText: string;
  link?: string;
  path: string;
};

export type CountersCardProps = {
  icon: React.ReactNode;
  stats: string;
  title: string;
};

export type InstitutionType = {
  id: number;
  name: string;
  address: string;
  logo: string;
  rating: string;
  courses: string[];
  cover_image: string;
  slug: string;
  universities?: string[];
};

export type SearchInstitutionType = {
  id: number;
  name: string;
  address: string;
  description: string;
  college_detail: {
    estd_date: string;
    logo: string;
    contact_no: string;
    website_url: string;
    about_us: string;
    cover_image: string;
    view_count: string;
    brochure: string;
  };
  universities: [];
  slug: string;
};

export type ExamCardType = {
  id: number;
  name: string;
  date?: string;
  start_time?: string;
  end_time?: string;
  full_marks?: number;
  admission_test_details?: {
    id: number;
    name: string;
    code: string;
    description: string;
    university: number;
    education_level: number;
    full_marks: string;
    pass_marks: string;
    is_negative_marking: boolean;
    negative_marking_percentage: string;
    course_id: [];
  };
  type?: string;
  question_count: number;
};

export type CourseResponse = {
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
  view_count: number;
  bookmark_id: number;
  is_lms: boolean;
  slug: string;
};
