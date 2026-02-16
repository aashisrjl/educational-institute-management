export enum INSTITUTION_TYPE {
  COLLEGE = 0,
  UNIVERSITY = 1,
  SCHOOL = 2,
}

export enum Gender {
  'Male' = 'M',
  'Female' = 'F',
  'Others' = 'O',
}

export enum ApplyStatus {
  'Approved' = 'AP',
  'Not_Requested' = 'NR',
  'Pending' = 'P',
  'Declined' = 'DE',
}

export enum ExamMode {
  'Online' = 'on',
  'Physical' = 'ph',
}

export enum User {
  'Admin' = 'admin',
  'Student' = 'student',
  'College' = 'college',
  'University' = 'university',
}

export enum ProfileTabs {
  'ONLINE_EXAM' = 0,
  'PHYSICAL_EXAM' = 1,
  'MOCK_EXAM' = 2,
  'RESULT' = 3,
}

export enum Institutions {
  college = 'college',
  university = 'university',
  school = 'school',
  course = 'course',
}

export enum Materials {
  course = 'course',
  admissionTest = 'admissiontest',
}

export enum Artifacts {
  book = 'book',
  qs_soln = 'qs_soln',
  video = 'video',
  audio = 'audio',
}

export const AudioVideoType = {
  All: undefined,
  Audio: 'audio',
  Video: 'video',
};

export enum LandingExamType {
  online_exam = 'online_exam',
  physical_exam = 'physical_exam',
  mock_exam = 'mock_exam',
  results = 'result',
}

export enum LiveExamType {
  on = 'Online',
  ph = 'Physical',
}
