class Urls {
  // note: place / at last for post, patch
  // static const host = 'http://78.47.234.123:5000/api/v1';
  // temporary host.....

  static const prodServer = 'https://saralshikshya.com/backend';

  static const devUrl = 'http://202.166.198.129:5070';
//   static const uatUrl = 'https://saralsikshya.rabindratamang.com.np/backend';
static const uatUrl = 'http://192.168.100.26:20500';


  static const baseUrl = uatUrl;

  static const host = '$baseUrl/api/v1';
  static const frontEndImageApi = '$baseUrl/image';
  static const frontEndMediaImageApi = '$baseUrl/media/image';

  // static const host = 'http://192.168.11.251:8000/api/v1';

  // users login
  static const login = '$host/users/login/';
  static const refreshToken = '$host/users/token/refresh/';
  static const recaptchaUrl = '$host/users/recaptcha/';
  static const registration = '$host/student/registration/';
  static const educationLevel = '$host/student/education-level/';
  static const fetchProfile = '$host/student/profile/';
  static const deleteProfile = '$host/student/deactivate-student/';
  static const fetchServiceList = '$host/service/';
  static const fetchFaq = '$host/info/faq/';

  static const fetchAboutUs = '$host/info/about-us-content/';
  static const fetchAboutUsMedia = '$host/info/about-us-media/';
  static const forum = '$host/forum/';
  static const postFeedback = '$host/info/feedback/';
  static const resetPassword = '$host/users/request-reset-password/';
  static const resendOtp = '$host/users/resend-otp/';
  static const changePassword = '$host/users/password-change/';
  static const fetchService = '$host/service/';
  static const fetchServiceFromId =
      '$host/service/id/'; // replace id with the service id.
  static const fetchSubject = '$host/service/subject/';
  static const fetchCourse = '$host/service/course/';
  static const comments =
      '$host/forum/id/comment/'; // replace id with the forum id.
  static const serviceForm =
      '$host/service/service_id/service-form/'; // replace id with the service id.
  static const fetchSubjectFromCourseId =
      '$host/service/course/id/subject/'; //replace id with course id
  static const getAdvertisement = '$host/advertisement/page/?page_name=';
  static const fetchComment = '$host/forum/';
  static const fetchCoursesFromServiceId =
      '$host/service/id/course/'; //replace id with service id
  static const quizFromId =
      '$host/assessment/subject/id/quiz/'; //replace id with service id
  static const fetchModelSets =
      '$host/assessment/course/id/model-set/'; //replace id with course id
  static const fetchCourseFromId =
      '$host/service/course/id/'; //replace id from service id
  static const fetchModelQuestionSetFromId =
      '$host/assessment/course/model-set/id/'; //replace id from model-set;
  static const fetchContactUs = '$host/info/contact-us/';
  static const fetchMapLocation = '$host/info/map-location/';
  static const itTrainingCourses =
      '$host/service/course/it-training/id/'; //replace id from course id
  static const forumById = '$host/forum/id/';

  //replace image with image path

  // Auth
  static const resetForgotPasswirdApi = '$host/users/reset-password/';
  static const verifyOTPApi = '$host/users/verify-otp/';
  static const sendVerficationEmail = '$host/users/send-verification-mail/';
  static const appUpdateApi = '$host/dashboard/app-version/';
  static const universityFacultyApi =
      '$host/academic-directory/university/all-detail/';
  static const collegeAPi =
      '$host/academic-directory/affiliate-college/?faculty_id=facility_code/'; //replace facility_code with facality code

  static const myFeedbacks = '$host/info/my-feedback/';

  //Assessments
  static String getExamQuestionUrl(
      {required int questionSetId, required int sectionId}) {
    return "$host/assessment/questions/filter/$questionSetId/$sectionId/";
  }

  static String getMockQuestionUrl(
      {required int questionSetId, required int sectionId}) {
    return "$host/mock-test/mock-test-filtered-questions/$questionSetId/$sectionId/";
  }

  static String assessmentSectionUrl =
      "$host/assessment/section/admission_test_id/question_set_id/admission-tests/";

  //Exam
  static String examsByEducationLevelUrl =
      "$host/exam/exam-by-education-level/";
  static String upcommingExam = "$host/exam/upcoming-exams/";
  static String applyExam = "$host/exam/exam-request/";
  static String cancelExamRequest =
      "$host/exam/exam-request-detail/exam_request_id/";
  static String examQuestionAttempt =
      "$host/result/exam-question-answer-attempt/";
  static String examAttempt = "$host/exam/exam-attempt/";
  static String examAttemptDetails = "$host/exam/exam-attempt-detail/exam_id/";

  static String getexamAttemptedQuestion({required int examId}) {
    return "$host/result/exam-question-answer-attempt/$examId/";
  }

  static String resultsUrl = "$host/result/exam-result/";
  static String resultDetailsUrl = "$host/result/specific-result/result_id/";
  static String resultPreviewUrl =
      "$host/result/preview-result/exam_id/question_set_id/";
  static String admitCardUrl = "$host/exam/admit-card-generate/exam_id/";

  //Bookmarks API
  static const String bookmarkUrl = "$host/assessment/bookmarks/";

  //MockTest API
  static const String mockTestByEL =
      "$host/mock-test/mock-test-by-education-level/";

  static const String notificationRegister =
      "$host/notification/register-device/";
  static const String notificationFetch =
      "$host/notification/user/notifications/";

  static const String notificationCount =
      "$host/notification/get-notification-count/";
  static const String saveNotificationTopic =
      "$host/notification/log-subscription/";
  static const String fetchNotificationTopic =
      "$host/notification/subscriptions/";
  static const String subNotificationTopic = "$host/notification/subscribe/";
  static const String unSubNotificationTopic =
      "$host/notification/unsubscribe/";

  static const String fetchForumList = "$host/forum/?page=1&page_size=10";

  static const String fetchForumCommentsList =
      "$host/forum/forum_id/individualForumId/comment/";

  static const String likeForumOrComment = "$host/forum/like-forum/";

  static const String addToBookMark = "$host/common/base-bookmarks/";

  static const String reportForum = "$host/forum/report-forum/";

  static const String addNewForum = "$host/forum/";

  static const String deleteForum = "$host/forum/id/";

  static const String updateForum = "$host/forum/forum_id/";


}
