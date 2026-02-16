export type AudioVideoType = {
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

export type ArtifactsType = {
  id: number;
  created_at: string;
  updated_at: string;
  created_by_id: number;
  updated_by_id: number;
  entity_id: number;
  entity_type: string;
  title: string;
  file: string;
  description: string;
  type: string;
  author?: string;
};

export type NotesType = {
  id: number;
  created_at: string;
  updated_at: string;
  created_by_id: number;
  updated_by_id: number;
  entity_id: number;
  entity_type: string;
  name: string;
  description: string;
  file: string;
};

export type LiveClassesType = {
  id: number;
  created_at: string;
  updated_at: string;
  created_by_id: number;
  updated_by_id: number;
  entity_id: number;
  entity_type: string;
  name: string;
  course_by: string;
  description: string;
};

export type LandingSearchForm = {
  entity_type?: string;
  name?: string;
};

export type DetailsType = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  code: string;
  description: string;
  university_id: number;
  education_level_id: number;
};

export type LmsHomePageType = {
  popular_books: ArtifactsType[];
  notes: NotesType[];
  question_set_solution: ArtifactsType[];
};

export type LmsMaterialType = {
  exam_pattern: ExamPatternType[];
  details: DetailsType;
  books: ArtifactsType[];
  live_classes: LiveClassesType[];
  notes: NotesType[];
  question_set_solution: ArtifactsType[];
};

export type ExamPatternType = {
  id: number;
  created_at: string;
  updated_at: string;
  created_by_id: number;
  updated_by_id: number;
  entity_id: number;
  entity_type: string;
  section_name: string;
  number_of_questions: number;
  maximum_marks: number;
  section_topics: string[];
};

export type SyllabusTopicType = {
  section_name: string;
  entity_id: number;
  entity_type: string;
  section_topics: {
    id: number;
    topic_name: string;
  }[];
};

export type LmsHomePageSearchType = {
  id: number;
  name: string;
};

export type MaterialsSearchType = {
  name: string;
  entity_type: string;
  entity_id: string;
};

export type ELearningParamsType = {
  id: string;
  type: string;
  entity_id?: string;
  hasSearchComponent: boolean;
  artifactsType?: string;
};

export type SiteHeaderContentType = {
  id: number;
  site_title: string;
  site_content: string;
  header_type: string;
};

export type LMSMaterialsListType = {
  id: number;
  name: string;
  is_lms: boolean;
};
