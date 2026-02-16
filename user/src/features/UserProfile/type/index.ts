export type UserDetails = {
  dob: string;
  gender: string;
  phone_number: string;
  email: string;
  user_education: string;
  previous_institution: string;
};

export type ExamType = {
  id: number;
  name: string;
  date: string;
  start_time: string;
  end_time: string;
  local_date: string;
  admission_test_details: {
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
  type: string;
  exam_center: number;
  is_real_time_result: true;
  scheduled_result_time: string;
  batch_no: string;
  exam_sets: [
    {
      exam: number;
      question_set: number;
    },
  ];
  exam_request_id: number;
  status: string;
  question_count: number;
  instructions: string;
  has_submitted: boolean;
};

export type ResultType = {
  pass_marks: number;
  scheduled_result_time: string;
  id: number;
  exam_name: string;
  marks: number;
  grade: string;
  type: string;
  exam_date: string;
  exam_start_time: string;
  full_marks: number;
  total_right_answers: number;
  total_wrong_answers: number;
  exam_type: string;
};

export type ExamApplyType = {
  exam: number;
  user: number;
  is_approved: string;
  is_active?: boolean;
  exam_request_id?: number;
};

export type AttemptExamType = {
  exam: number;
};

export type ResultDataType = {
  exam_result: ResultType[];
};

export type AdmitCardUserInfoType = {
  registration_number: string;
  symbol_no: string;
  student_name: string;
  photo: string;
  gender: string;
  date_of_birth: string;
  course: string[];
  exam_name: string;
  exam_date: string;
  exam_time: string;
  exam_center: string;
  exam_instructions: string;
};

export type MockExamType = {
  id: number;
  name: string;
  mock_test_set: MockTestSetType[];
  admission_test_details: {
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
    course_name: [];
  };
  admission_test: number;
  question_count: number;
};

export type MockTestSetType = {
  id: number;
  mock_test: number;
  question_set: number;
};

export type UserProfileType = {
  id: number;
  user: number;
  email: string;
  first_name: string;
  middle_name: string;
  last_name: string;
  full_name: string;
  gender: string;
  address: string;
  profile_picture: string;
  education_level: number;
  user_education: number;
  dob: string;
  phone_number: string;
  registration_number: string;
  created_at: string;
  active: string;
  previous_institution: string;
};

export type DashboardSearchType = {
  name?: string;
};
