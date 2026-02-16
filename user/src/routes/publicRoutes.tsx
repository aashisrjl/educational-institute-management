import { Layout } from '@eduPlatform/components/Elements';
import {
  ForgotPassword,
  Login,
  Register,
  ResetPassword,
  VerificationStep,
} from '@eduPlatform/features/Auth';
import {
  InstitutionNews,
  CollegeProfile,
  CourseDetail,
  NewsDetails,
  InstitutionQuestion,
  InstitutionGallery,
  InstitutionCourses,
  AllInstitutionList,
  SchoolProfile,
  UNIVERSITY_PROFILE,
  InstitutionScholarship,
  AllCourseList,
} from '@eduPlatform/features/InstitutionProfile';
import { LandingPageRoutes } from '@eduPlatform/features/LandingPage';
import { Navigate } from 'react-router-dom';
import { ROUTES } from './routes.constant';
import {
  Policy,
  TermsCondition,
} from '@eduPlatform/features/TermsAndConditions';

export const unAuthenticatedRoutes = [
  {
    element: (
      <Layout>
        <LandingPageRoutes />
      </Layout>
    ),
    path: ROUTES.LANDING,
  },
  {
    element: (
      <Layout>
        <CollegeProfile />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.COLLEGE_PROFILE,
  },
  {
    element: (
      <Layout>
        <UNIVERSITY_PROFILE />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.UNIVERSITY_PROFILE,
  },
  {
    element: (
      <Layout>
        <SchoolProfile />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.SCHOOL_PROFILE,
  },
  {
    element: (
      <Layout>
        <InstitutionNews />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.generateFullPath('NEWS_AND_ARTICLE'),
  },
  {
    element: (
      <Layout>
        <CourseDetail />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.COURSE,
  },
  {
    element: (
      <Layout>
        <NewsDetails />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.generateFullPath('NEWS_DETAILS'),
  },
  {
    element: (
      <Layout>
        <InstitutionGallery />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.generateFullPath('GALLERY'),
  },
  {
    element: (
      <Layout>
        <InstitutionQuestion />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.generateFullPath('QUESTION_AND_ANSWER'),
  },
  {
    element: (
      <Layout>
        <InstitutionCourses />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.generateFullPath('COURSES'),
  },
  {
    element: (
      <Layout>
        <AllInstitutionList />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.INSTITUTION_LIST,
  },
  {
    element: (
      <Layout>
        <InstitutionScholarship />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.generateFullPath('SCHOLARSHIP'),
  },
  {
    element: (
      <Layout>
        <AllCourseList />
      </Layout>
    ),
    path: ROUTES.INSTITUTION.COURSE_LIST,
  },
  {
    element: (
      <Layout>
        <Policy />
      </Layout>
    ),
    path: ROUTES.PUBLIC.PRIVACY_POLICY,
  },
  {
    element: (
      <Layout>
        <TermsCondition />
      </Layout>
    ),
    path: ROUTES.PUBLIC.TERMS_AND_CONDITION,
  },
];

export const publicRoutes = [
  { path: ROUTES.PUBLIC.generateFullPath('REGISTER'), element: <Register /> },
  {
    path: ROUTES.PUBLIC.generateFullPath('VERIFICATION'),
    element: <VerificationStep />,
  },
  {
    path: ROUTES.PUBLIC.generateFullPath('FORGOTPASSWORD'),
    element: (
      <ForgotPassword
        onSuccessNavigation={ROUTES.PUBLIC.generateFullPath('RESETPASSWORD')}
      />
    ),
  },
  {
    path: ROUTES.PUBLIC.generateFullPath('RESETPASSWORD'),
    element: <ResetPassword />,
  },
  {
    path: ROUTES.PUBLIC.generateFullPath('REVERIFY'),
    element: <VerificationStep />,
  },
  {
    path: ROUTES.PUBLIC.generateFullPath('LOGIN'),
    element: <Login />,
  },
  { path: '*', element: <Navigate to="." /> },
];
