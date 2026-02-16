import { QuestionType } from '@eduPlatform/features/Exam';

export type BookMarkDataType = {
  id: number;
  question_detail: QuestionType;
  user: number;
};

export type InstitutionBookmarkType = {
  id: number;
  user: number;
  entity_type: string;
  entity_id: number;
  entity_details: {
    id: number;
    name: string;
    title?: string;
    address: string;
    description: string;
    institution_detail?:
      | SchoolDetailType
      | CollegeDetailType
      | UniversityDetailType;
    courses?: string[];
    programs?: string[];
    type?: string;
    entity_id?: number;
    entity_type?: string;
    slug: string;
  };
};

export type SchoolDetailType = {
  estd_date: string;
  logo: string;
  contact_no: string;
  website_url: string;
  view_count: number;
};

export type CollegeDetailType = {
  estd_date: string;
  logo: string;
  contact_no: string;
  website_url: string;
  view_count: number;
};

export type UniversityDetailType = {
  estd_date: string;
  logo: string;
  website_url: string;
  cover_image: number;
  view_count: number;
};

export type SearchBookmarkType = {
  name?: string;
};

export type ArtifactsType = {
  id: number;
  created_at: string;
  updated_at: string;
  created_by_id: number;
  updated_by_id: number;
  entity_id: number;
  entity_type: string;
  title: string;
  file?: string;
  description: string;
  type: string;
  url?: string;
};
