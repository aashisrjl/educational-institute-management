import { IInitDataPermission } from "@sikaai/service/service-dashboard";

export enum SUBJECT_TYPE {
  VERBAL_ABILITY = "CVA101",
  QUANTITATIVE_ABILITY = "CQA102",
  LOGICAL_REASONING = "CLR103",
  GENERAL_AWARENESS = "abc012",
  VERBAL_ABILITY_KUUMAT = "abc111",
  QUANTITATIVE_ABILITY_KUUMAT = "abc222",
}

export enum ExamType {
  ph = "Physical",
  on = "Online",
}

export enum ExamApproval {
  PENDING = "pe",
  APPROVED = "ap",
  DECLINED = "de",
}

export enum AudioVideoType {
  audio = "Audio",
  video = "Video",
}

export const cmsPermissions = {
  college: "college_cms",
  university: "university_cms",
  school: "school_cms",
  course: "course_cms",
} as Record<string, keyof IInitDataPermission>;

export const lmsPermssions = {
  course: "course_lms",
  admissiontest: "admission_test_lms",
  lmscourse: "course_lms",
} as Record<string, keyof IInitDataPermission>;

export const claimRequestPermission = {
  school: "claim_request_school",
  college: "claim_request_college",
} as Record<string, keyof IInitDataPermission>;
