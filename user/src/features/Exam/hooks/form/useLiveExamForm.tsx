import { useViewProfileQuery } from '@eduPlatform/features/UserProfile';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import { useExamAttemptQuery } from '../query/useExamAttempt';
import { ExamState } from '../../Components/type';

export const useLiveExamForm = () => {
  const formMethods = useForm();
  const { data: userProfile } = useViewProfileQuery();
  const { mutate: attemptExam } = useExamAttemptQuery();
  const { exam_id } = useLocation().state as ExamState;

  const selectAnswer = (data: object) => {
    const user_id = Number(userProfile?.user);
    const question_id = Number(Object.keys(data)[0]);
    const answer_id = Number(Object.values(data)[0]);
    const exam = Number(exam_id);
    attemptExam({
      exam: exam,
      answer_option: answer_id,
      question: question_id,
      user: user_id,
    });
  };

  return { formMethods, selectAnswer };
};
