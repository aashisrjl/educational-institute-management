import { Layout } from '@eduPlatform/components/Elements/Layout';
import { ForgotPassword, ResetPassword } from '@eduPlatform/features/Auth';
import { Bookmarks } from '@eduPlatform/features/Bookmark';
import {
  ELearning,
  ELearningCourse,
  AdmissionTest,
  ELearningBooks,
  ELearningNotes,
  ELearningQuestions,
  ELearningClasses,
  ELearningAudioVideo,
  AudioVideoDetail,
} from '@eduPlatform/features/ELearning';
import {
  AllMockExam,
  ExamInstruction,
  LiveExamOneTab,
  MockExam,
} from '@eduPlatform/features/Exam';
import {
  InstitutionForums,
  MyDoubts,
} from '@eduPlatform/features/InstitutionProfile';
import { Result, ResultPreview } from '@eduPlatform/features/Result';
import { ChangePassword, Profile } from '@eduPlatform/features/UserProfile';
import { Navigate } from 'react-router-dom';
import { ROUTES } from './routes.constant';

export const protectedRoutes = [
  {
    path: ROUTES.PROTECTED.generateFullPath('PROFILE'),
    element: (
      <Layout>
        <Profile />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('BOOKMARK'),
    element: (
      <Layout>
        <Bookmarks />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('CHANGEPASSWORD'),
    element: <ChangePassword />,
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('LIVE_EXAM'),
    element: <LiveExamOneTab />,
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('MOCK_EXAM'),
    element: (
      <Layout>
        <MockExam />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('MOCK_EXAM_LIST'),
    element: (
      <Layout>
        <AllMockExam />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('FORGOTPASSWORD'),
    element: (
      <ForgotPassword
        onSuccessNavigation={ROUTES.PROTECTED.generateFullPath('RESETPASSWORD')}
      />
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('RESETPASSWORD'),
    element: <ResetPassword />,
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('RESULTPREVIEW'),
    element: (
      <Layout>
        <ResultPreview />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('RESULT'),
    element: (
      <Layout>
        <Result />
      </Layout>
    ),
  },
  {
    element: (
      <Layout>
        <InstitutionForums />
      </Layout>
    ),
    path: ROUTES.PROTECTED.generateFullPath('INSTITUTION_FORUMS'),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('EXAM_INSTRUCTION'),
    element: (
      <Layout>
        <ExamInstruction />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('FORUMS'),
    element: (
      <Layout>
        <InstitutionForums />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('E_LEARNING'),
    element: (
      <Layout>
        <ELearning />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('COURSE'),
    element: (
      <Layout>
        <ELearningCourse />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('ADMISSION_TEST'),
    element: (
      <Layout>
        <AdmissionTest />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('BOOKS'),
    element: (
      <Layout>
        <ELearningBooks />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('NOTES'),
    element: (
      <Layout>
        <ELearningNotes />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('QUESTION_SETS'),
    element: (
      <Layout>
        <ELearningQuestions />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('LIVE_CLASSES'),
    element: (
      <Layout>
        <ELearningClasses />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('AUDIO_AND_VIDEO'),
    element: (
      <Layout>
        <ELearningAudioVideo />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('AUDIO_VIDEO_DETAIL'),
    element: (
      <Layout>
        <AudioVideoDetail />
      </Layout>
    ),
  },
  {
    path: ROUTES.PROTECTED.generateFullPath('MY_DOUBTS'),
    element: (
      <Layout>
        <MyDoubts />
      </Layout>
    ),
  },
  {
    path: '*',
    element: <Navigate to={ROUTES.PROTECTED.generateFullPath('PROFILE')} />,
  },
];
