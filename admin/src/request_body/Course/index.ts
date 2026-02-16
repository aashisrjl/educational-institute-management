import { ICourseInfoById, ICourseResById } from "@sikaai/service/sikaai-course";

export interface ICourseReq
  extends Omit<ICourseResById, "course_info">,
    Omit<ICourseInfoById, "time_limit"> {
  time_limit: number;
}

export const getCourseReqBody = ({
  courseId,
  courseDetails,
}: {
  courseId: string;
  courseDetails: ICourseReq;
}) => {
  return {
    id: courseId,
    name: courseDetails?.name,
    description: courseDetails?.description,
    course_info: {
      deduction_mark: courseDetails?.deduction_mark,
      time_limit: courseDetails?.time_limit.toString(),
      total_questions: courseDetails?.total_questions,
    },
  };
};
