export type AdmitCardUserInfoProps = {
  title: string;
  value: string;
};

export type CollectAdmitCardProps = {
  exam_name: string;
  exam_status: string;
  exam_id: number;
};
export type ActivitiesBadgeProps = {
  title: string;
  value: number | string;
  color: string;
};

export type BeginExamProps = {
  isDisabled?: boolean;
  examId: number;
  questionSetID: number;
  admissionTestId: number;
};

export type ExamApplyProps = {
  isDisabled?: boolean;
  examId: number;
  user: number;
  examRequestId: number;
};
