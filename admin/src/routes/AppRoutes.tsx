import { useNavigate, useRoutes } from "react-router-dom";
import { NAVIGATION_ROUTES } from "./routes.constant";
import Login from "@sikaai/pages/Auth/Login";
import Layout from "@sikaai/components/layouts";
import PremiumAd from "@sikaai/pages/Advertisement/PremiumAd";
import AdvanceAd from "@sikaai/pages/Advertisement/AdvanceAd";
import BasicAd from "@sikaai/pages/Advertisement/BasicAd";
import FAQ from "@sikaai/pages/FAQ";
import AdmissionTest from "@sikaai/pages/Services";
import ServiceSection from "@sikaai/pages/Services/QuestionBased/Subject";
import QuestionSet from "@sikaai/pages/Services/QuestionBased/QuestionSet";
import AbroadStudies from "@sikaai/pages/Services/FormBased";
import ModelSet from "@sikaai/pages/Services/QuestionBased/ModalSet";
import Courses from "@sikaai/pages/Services/QuestionBased/Courses";
import QuestionUpload from "../pages/Services/QuestionBased/Questions/QuestionUpload";
import Dashboard from "@sikaai/pages/Dashboard";
import FormBased from "@sikaai/pages/Services/FormBased";
import Forum from "@sikaai/pages/Forum";
import AboutUs from "@sikaai/pages/AboutUs";
import { useAuthentication } from "@sikaai/service/sikaai-auth";
import { useEffect } from "react";
import Spinner from "@sikaai/components/spinner";
import NonQuestionnaire from "@sikaai/pages/Services/NonQuestionnaire";
import ForumAnswer from "@sikaai/pages/Forum/ForumComment";
import Roles from "@sikaai/pages/Roles";
import ContactUs from "@sikaai/pages/ContactUs";
import PageNotFound from "@sikaai/pages/PageNotFound";
import ViewQuestion from "@sikaai/pages/Services/QuestionBased/Questions/QuestionView";
import QuestionViewForm from "@sikaai/pages/Services/QuestionBased/Questions/QuestionViewForm";
import Feedback from "@sikaai/pages/Feedback";
import User_Management from "@sikaai/pages/MasterData/UserManagement";
import QuestionSetPage from "@sikaai/pages/Services/QuestionSetPage";
import CoursePage from "@sikaai/pages/MasterData/CoursePage";
import UniversityPage from "@sikaai/pages/MasterData/UniversityPage";
import CollegePage from "@sikaai/pages/MasterData/CollegePage";
import SectionPage from "@sikaai/pages/Services/SectionPage";
import QuestionSetDetails from "@sikaai/pages/Services/QuestionSetDetails";
import QuestionDetails from "@sikaai/pages/Services/QuestionDetails";
import ExamCenterPage from "@sikaai/pages/MasterData/ExamCenterPage";
import ExamRequestPage from "@sikaai/pages/Exam/ExamRequest";
import PublishedExam from "@sikaai/pages/Exam/PublishedExam";
import UnPublishedExam from "@sikaai/pages/Exam/UnpublishedExam";
import UpcomingExam from "@sikaai/pages/Exam/UpcomingExam";
import ResultView from "@sikaai/pages/Exam/ResultView";
import LiveExamSetup from "@sikaai/pages/Exam";
import MockExamSetup from "@sikaai/pages/Exam/MockExam";
import { UniversityCms } from "@sikaai/pages/CMS/UniversityCms";
import { CollegeCms } from "@sikaai/pages/CMS/CollegeCms";
import SchoolCms from "@sikaai/pages/CMS/SchoolCms";
import { ParentSectionCMS } from "@sikaai/pages/CMS/components/ParentSection";
import { CMSHeader } from "@sikaai/pages/CMS/CMSHeader";
import { CourseCMSParent } from "@sikaai/pages/CMS/components/Courses";
import CourseCms from "@sikaai/pages/CMS/CourseCms";
import SchoolPage from "@sikaai/pages/MasterData/SchoolPage";
import ClaimRequest from "@sikaai/pages/ClaimRequest";
import { ApplicationRequest } from "@sikaai/pages/Application";
import { ScholarshipRequest } from "@sikaai/pages/Application/Scholarship";
import { AdmissionRequest } from "@sikaai/pages/Application/Admission";
import TokenService, { Role } from "@sikaai/service/service-token";
import LMSCourse from "@sikaai/pages/LMS/LMSCourse";
import { CourseLMSParent } from "@sikaai/pages/LMS/CourseLMSParent";
import LMSAdmission from "@sikaai/pages/LMS/LMSAdmission";
import { AdmssionLMSParent } from "@sikaai/pages/LMS/AdmissionLMSParent";
import { SectionTopics } from "@sikaai/pages/LMS/components/SectionTopics";
import ModulePage from "@sikaai/pages/Roles/ModulePage";
import { useInitData } from "../context";
import { MODULE_NAME } from "@sikaai/utils/constant";

const PermissionComponent = ({
  Component,
  permissions,
}: {
  permissions: string[];
  Component: JSX.Element;
}) => {
  if (permissions?.includes("read")) {
    return <>{Component}</>;
  }
  return <PageNotFound />;
};

const AppRoutes = () => {
  const { data: isAuthenticated, isFetching, isLoading } = useAuthentication();
  const navigate = useNavigate();
  const token = TokenService.getTokenDetails();
  const data = useInitData();
  const permissonList = data?.data?.permissions ? data.data.permissions : [];
  console.log("permissionlist", permissonList);

  useEffect(() => {
    if (!isFetching && !isAuthenticated) {
      // useLogoutMutation();
      navigate(NAVIGATION_ROUTES.LOGIN);
    }
  }, [isAuthenticated]);

  const routes = [
    {
      path: NAVIGATION_ROUTES.DASHBOARD,
      element: isAuthenticated ? (
        <Layout>
          <Dashboard />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.PREMIUM_AD,
      element: isAuthenticated ? (
        <Layout>
          <PremiumAd />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.ADVANCE_AD,
      element: isAuthenticated ? (
        <Layout>
          <AdvanceAd />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.BASIC_AD,
      element: isAuthenticated ? (
        <Layout>
          <BasicAd />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.MODULES,
      element: isAuthenticated ? (
        <Layout>
          <ModulePage />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.FAQ,
      element: isAuthenticated ? (
        <Layout>
          <FAQ />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.ADMISSION_TEST,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.admissionTest as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <AdmissionTest />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.PUBLISHED_RESULT,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.publishedResult as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <PublishedExam />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },

    {
      path: NAVIGATION_ROUTES.UNPUBLISHED_RESULT,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.unpublishedResult as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <UnPublishedExam />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.UPCOMING_EXAM,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.upcomingExam as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <UpcomingExam />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CMSHEADER,
      element: isAuthenticated ? (
        <Layout>
          <CMSHeader />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.LMSCOURSE,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[MODULE_NAME.courseLms as keyof typeof permissonList]
          }
          Component={
            <Layout>
              <LMSCourse />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.LMSCOURSEDETAIL,
      element: isAuthenticated ? (
        <Layout>
          <CourseLMSParent />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.LMSADMISSION,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.admissionTestLms as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <LMSAdmission />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.LMSADMISSIONDETAIL,
      element: isAuthenticated ? (
        <Layout>
          <AdmssionLMSParent />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.LMSSECTIONTOPIC,
      element: isAuthenticated ? (
        <Layout>
          <SectionTopics />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.LIVE_EXAM,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[MODULE_NAME.liveExam as keyof typeof permissonList]
          }
          Component={
            <Layout>
              <LiveExamSetup />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },

    {
      path: NAVIGATION_ROUTES.MOCK_EXAM,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[MODULE_NAME.mockExam as keyof typeof permissonList]
          }
          Component={
            <Layout>
              <MockExamSetup />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },

    {
      path: NAVIGATION_ROUTES.EXAM_REQUEST_PAGE,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.upcomingExam as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <ExamRequestPage />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },

    {
      path: NAVIGATION_ROUTES.RESULT_DETAIL,
      element: isAuthenticated ? (
        <Layout>
          <ResultView />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },

    {
      path: NAVIGATION_ROUTES.QUESTION_DETAILS,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.admissionTest as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <QuestionDetails />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.ADMISSION_TEST}/questionset/:testId/`,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.admissionTest as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <QuestionSetPage />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.ADMISSION_TEST}/:qSetId/setdetail/:testId/`,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.admissionTest as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <QuestionSetDetails />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.ADMISSION_TEST}/section/:testId/`,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.admissionTest as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <SectionPage />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.COURSES}/:service/:serviceId`,
      element: isAuthenticated ? (
        <Layout>
          <Courses />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.SUBJECTS}/:service/:serviceId/:course/:courseId`,
      element: isAuthenticated ? (
        <Layout>
          <ServiceSection />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.QUESTION_SET}/:service/:serviceId/:course/:courseId/:subject/:subjectId`,
      element: isAuthenticated ? (
        <Layout>
          <QuestionSet />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.FORM}/:service/:id`,
      element: isAuthenticated ? (
        <Layout>
          <FormBased />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.NON_QUESTIONNAIRE}/:service/:id`,
      element: isAuthenticated ? (
        <Layout>
          <NonQuestionnaire />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.CREATE_QUESTION_SET}/:service/:serviceId/:course/:courseId/:subject/:subjectId/:questionSet/:questionSetId`,
      element: isAuthenticated ? (
        <Layout>
          <QuestionUpload />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.VIEW_QUESTION_SET}/:service/:serviceId/:course/:courseId/:subject/:subjectId/:questionSet/:questionSetId`,
      element: isAuthenticated ? (
        <Layout>
          <ViewQuestion />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.VIEW_QUESTION}/:service/:serviceId/:course/:courseId/:subject/:subjectId/:questionSet/:questionSetId/question/:id`,
      element: isAuthenticated ? (
        <Layout>
          <QuestionViewForm />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.MODEL_SET}/:service/:serviceId/:course/:courseId`,
      element: isAuthenticated ? (
        <Layout>
          <ModelSet />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.ABROAD_STUDIES,
      element: isAuthenticated ? (
        <Layout>
          <AbroadStudies />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.FORUM,
      element: isAuthenticated ? (
        <Layout>
          <Forum />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: `${NAVIGATION_ROUTES.FORUM_ANSWER}/:id`,
      element: isAuthenticated ? (
        <Layout>
          <ForumAnswer />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },

    {
      path: NAVIGATION_ROUTES.FEEDBACK,
      element: isAuthenticated ? (
        <Layout>
          <Feedback />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },

    {
      path: NAVIGATION_ROUTES.ROLES,
      element: isAuthenticated ? (
        <Layout paddingBottom={10}>
          <Roles />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.ABOUT_US,
      element: isAuthenticated ? (
        <Layout>
          <AboutUs />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CONTACT_US,
      element: isAuthenticated ? (
        <Layout>
          <ContactUs />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.USER_MANAGEMENT,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.userManagement as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <User_Management />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.COURSE_LIST,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.courseMaster as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <CoursePage />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.COLLEGE_LIST,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.collegeMaster as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <CollegePage />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.SCHOOL_LIST,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.schoolMaster as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <SchoolPage />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CMSUNIVERSITY,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.univeristyCMS as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <UniversityCms />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CMSDETAIL,
      element: isAuthenticated ? (
        <Layout>
          <ParentSectionCMS />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CMSCOURSEDETAIL,
      element: isAuthenticated ? (
        <Layout>
          <CourseCMSParent />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CMSCOLLEGE,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[MODULE_NAME.collegeCMS as keyof typeof permissonList]
          }
          Component={
            <Layout>
              <CollegeCms />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CMSSCHOOL,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[MODULE_NAME.schoolCMS as keyof typeof permissonList]
          }
          Component={
            <Layout>
              <SchoolCms />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CMSCOURSE,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[MODULE_NAME.schoolCMS as keyof typeof permissonList]
          }
          Component={
            <Layout>
              <CourseCms />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.APPLICATIONREQUEST,
      element: isAuthenticated ? (
        <Layout>
          <ApplicationRequest />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },

    {
      path: NAVIGATION_ROUTES.SCHOLARSHIPREQUEST,
      element: isAuthenticated ? (
        <Layout>
          <ScholarshipRequest />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },

    {
      path: NAVIGATION_ROUTES.ADMISSIONREQUEST,
      element: isAuthenticated ? (
        <Layout>
          <AdmissionRequest />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CLAIMSCHOOL,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.claimRequestSchool as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <ClaimRequest />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CLAIMCOLLEGE,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.claimRequestCollege as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <ClaimRequest />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.UNIVERSITY_LIST,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[
              MODULE_NAME.universityMaster as keyof typeof permissonList
            ]
          }
          Component={
            <Layout>
              <UniversityPage />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.EXAM_CENTER,
      element: isAuthenticated ? (
        <PermissionComponent
          permissions={
            permissonList[MODULE_NAME.examCenter as keyof typeof permissonList]
          }
          Component={
            <Layout>
              <ExamCenterPage />
            </Layout>
          }
        />
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.LOGIN,
      element: <Login />,
    },
  ];

  const institutionRoutes = [
    {
      path: NAVIGATION_ROUTES.DASHBOARD,
      element: isAuthenticated ? (
        <Layout>
          <Dashboard />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.CMSDETAIL,
      element: isAuthenticated ? (
        <Layout>
          <ParentSectionCMS />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.SCHOLARSHIPREQUEST,
      element: isAuthenticated ? (
        <Layout>
          <ScholarshipRequest />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.ADMISSIONREQUEST,
      element: isAuthenticated ? (
        <Layout>
          <AdmissionRequest />
        </Layout>
      ) : (
        <PageNotFound />
      ),
    },
    {
      path: NAVIGATION_ROUTES.LOGIN,
      element: <Login />,
    },
  ];

  const mainRoutes = token?.role === Role.Admin ? routes : institutionRoutes;
  const route = useRoutes([
    ...mainRoutes,
    {
      path: "*",
      element: <PageNotFound />,
    },
  ]);
  if (isLoading) {
    return <Spinner />;
  }

  return route;
};

export default AppRoutes;
