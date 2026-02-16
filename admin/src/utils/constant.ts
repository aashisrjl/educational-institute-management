export const MODULE_NAME = {
  liveExam: "live_exam",
  mockExam: "mock_exam",
  adminDashboard: "admin_dashboard",
  userManagement: "userManagement",

  publishedResult: "published_result",
  unpublishedResult: "unpublished_result",
  examCenter: "examCenter",

  courseCMS: "courseCMS",
  schoolCMS: "schoolCMS",
  collegeCMS: "collegeCMS",
  univeristyCMS: "universityCMS",

  courseMaster: "courseMaster",
  schoolMaster: "schoolMaster",
  collegeMaster: "collegeMaster",
  universityMaster: "universityMaster",

  admissionTest: "admission_test",
  upcomingExam: "upcoming_exam",
  applicationRequestSchool: "applicationRequestSchool",
  applicationRequestCollege: "applicationRequestCollege",
  claimRequestCollege: "claimRequestCollege",
  claimRequestSchool: "claimRequestSchool",

  courseLms: "course_lms",
  admissionTestLms: "admission_test_lms",
};

export const isPermissionAvailable = ({
  data,
  permission,
}: {
  data?: string[];
  permission: string;
}) => {
  return (data ?? []).includes(`${permission}`);
};

export const tableActionPermission = ({
  ActionFunction,
  permission,
  data,
}: {
  data?: string[];
  permission: string;
  ActionFunction: () => void;
}) => {
  return (data ?? []).includes(`${permission}`) ? ActionFunction : undefined;
};

export const multiplePermission = ({
  data,
  permission,
}: {
  data?: string[][];
  permission: string;
}) => {
  return (data ?? []).some(permissionsList =>
    permissionsList?.includes(permission)
  );
};
