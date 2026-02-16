export const api = {
  init: "/api/v1/users/init-api/",
  user: {
    login: "/api/v1/users/login/",
  },
  service: {
    get: "/api/v1/service/",
    getById: "/api/v1/service/{id}/",
    patch: "/api/v1/service/{id}/",
    course: {
      get: "/api/v1/service/{service_id}/course/",
    },
  },
  courses: {
    get: "/api/v1/service/{service_id}/course/",
    getById: "/api/v1/service/course/{id}/",
    patch: "/api/v1/service/course/{id}/",
  },
  form: {
    get: "/api/v1/service/{service_id}/service-form/",
    getById: "/api/v1/service/service-form/{id}/",
    delete: "/api/v1/service/service-form/{id}/",
  },
  subjects: {
    get: "/api/v1/service/course/{course_id}/subject/",
    itTraining: {
      get: "/api/v1/service/course/it-training/",
      patch: "/api/v1/service/course/it-training/{id}/",
      post: "/api/v1/service/course/it-training/",
      delete: "/api/v1/service/course/it-training/{id}",
    },
  },
  role: {
    list: "/api/v1/users/roles/",
    update: "/api/v1/users/role-detail/:id/",
  },
  permission: {
    available: "/api/v1/users/module-permissions/",
    module: "/api/v1/users/role/:role_id/module/:module_id/permissions/",
    update: "/api/v1/users/role-module-permissions-detail/:role_id/:module_id/",
    moduleDetail: "/api/v1/users/module-detail/:id/",
    addPermission: "/api/v1/users/role-module-permissions/",
    roledBasedModule: "/api/v1/users/module-permission-by-role/:role/",
    unAssignedRole: "/api/v1/users/modules-without-permissions/:role/",
  },
  subjects_set: {
    get: "/api/v1/assessment/subject/{subject_id}/subject-set/",
    post: "/api/v1/assessment/subject/{subject_id}/subject-set/",
    getById: "/api/v1/assessment/subject/subject-set/{id}/",
    patch: "/api/v1/assessment/subject/subject-set/{id}/",
    delete: "/api/v1/assessment/subject/subject-set/{id}/",
  },
  forum: {
    get: "/api/v1/forum/",
    getById: "/api/v1/forum/{id}/",
    delete: "/api/v1/forum/{id}/",
    comment: {
      get: "/api/v1/forum/{forum_id}/comment/",
      post: "/api/v1/forum/{forum_id}/comment/",
      getById: "/api/v1/forum/{forum_id}/comment/{id}/",
      patch: "/api/v1/forum/{forum_id}/comment/{id}/",
      delete: "/api/v1/forum/{forum_id}/comment/{id}/",
    },
  },
  about: {
    fetch: "/api/v1/info/about-us-content/",
    edit: "/api/v1/info/about-us-content/{id}/",
    saveVideo: "/api/v1/info/about-us-media/",
    get: "/api/v1/info/about-us-media/",
    patch: "/api/v1/info/about-us-media/",
  },
  advertisement: {
    get: "api/v1/advertisement/?type={type}",
    post: "/api/v1/advertisement/",
    getById: "/api/v1/advertisement/get/{id}/",
    patch: "/api/v1/advertisement/{id}/",
    delete: "/api/v1/advertisement/{id}/",
    adPlacement: {
      get: "api/v1/advertisement/ad-placement-pages/",
    },
  },
  model_set: {
    get: "/api/v1/assessment/course/{course_id}/model-set/",
    getById: "/api/v1/assessment/course/model-set/{id}/",
    post: "/api/v1/assessment/course/{course_id}/model-set/",
    patch: "/api/v1/assessment/course/model-set/{id}/",
    delete: "/api/v1/assessment/course/model-set/{id}/",
    subject_set: {
      get: "/api/v1/assessment/course/{course_id}/subjects/subject-sets/",
    },
  },
  question: {
    get: "/api/v1/assessment/question/",
    post: "/api/v1/assessment/question/",
    getById: "/api/v1/assessment/question/{id}/",
    patch: "/api/v1/assessment/question/{id}/",
    delete: "/api/v1/assessment/question/{id}/",
    bulk: {
      get: "/api/v1/assessment/csv-file-format/",
      post: "/api/v1/assessment/subject/subject-set/{subject_set_id}/bulk-upload/",
    },
  },
  faq: {
    get: "/api/v1/info/faq/",
    post: "/api/v1/info/faq/",
    delete: "/api/v1/info/faq/{id}/",
    patch: "/api/v1/info/faq/{id}/",
    getById: "/api/v1/info/faq/{id}/",
    sequence: {
      patch: "/api/v1/info/faq/update-sequence-number/",
    },
  },
  dashboard: {
    get: "api/v1/dashboard/recent-registered-students/",
    card: {
      get: "api/v1/dashboard/",
    },
    admin: "/api/v1/dashboard/admin-dashboard/",
    getAdminBar: "/api/v1/dashboard/student-profile-count/",
    college: "/api/v1/dashboard/college-dashboard/:inst_id/",
    school: "/api/v1/dashboard/school-dashboard/:inst_id/",
    lineChart:
      "/api/v1/dashboard/apply-request-scholarship-count/:entity_type/:entity_id/",
    topCollege: "/api/v1/dashboard/colleges/:college_id/top-courses/:year/",
  },
  map: {
    get: "api/v1/info/map-location/",
    post: "api/v1/info/map-location/",
  },
  contact: {
    get: "api/v1/info/contact-us/",
    patch: "api/v1/info/update-contact-us/",
    getById: "api/v1/info/contact-us/{id}/",
  },
  feedback: {
    get: "/api/v1/info/feedback/",
    getById: "/api/v1/info/feedback/{id}/",
  },

  user_management: {
    get: "/api/v1/student/student-list/",
    change_status: {
      patch: "/api/v1/student/student-account-status/{id}/",
    },
  },

  // Saral Shikhya
  universitylist: {
    get: "/api/v1/entrance/list-university-test/",
    post: "/api/v1/entrance/admission-test/",
    getAll: "/api/v1/university/universities/",
    add: "/api/v1/university/universities/",
    delete: "/api/v1/university/universities/:id/",
    update: "/api/v1/university/universities/:id/",
    getSingle: "/api/v1/university/universities/:id/",
    educationLevel: "/api/v1/student/education-level/",
  },
  course: {
    getAll: "/api/v1/course/courses/",
    delete: "/api/v1/course/courses/:id/",
    getSingle: "/api/v1/course/courses/:id/",
    add: "/api/v1/course/courses/",
    lmsList: "/api/v1/lms/lms-course/",
  },
  admissionTest: {
    delete: "/api/v1/entrance/admission-test/:id/",
    getById: "/api/v1/entrance/admission-test/:id/",
    update: "/api/v1/entrance/admission-test/:id/",
    getAll: "/api/v1/entrance/admission-test/",
    lmsList: "api/v1/lms/lms-admission-test/",
  },
  questionSet: {
    post: "/api/v1/assessment/questionsets/",
    update: "/api/v1/assessment/questionsets/:id/",
    get: "/api/v1/assessment/question-sets/:id/admission-tests/",
    single: "/api/v1/assessment/questionsets/:id/",
    delete: "/api/v1/assessment/questionsets/:id/",
    perAdmissionTest:
      "/api/v1/assessment/questionset/as-per-admission-test/:id/",
  },
  college: {
    list: "/api/v1/college/colleges/",
    delete: "/api/v1/college/colleges/:id/",
    add: "/api/v1/college/colleges/",
    update: "/api/v1/college/colleges/:id/",
  },
  section: {
    list: "/api/v1/assessment/section/:admission_id/:questionset_id/admission-tests/",
    listTest: "/api/v1/assessment/section/:admission_id/admission-tests/",

    singleDetail: "/api/v1/assessment/section/:id/",
    post: "/api/v1/assessment/section/",
    questions:
      "/api/v1/assessment/questions/filter/:question_set_id/:section_id/",
    questionList:
      "/api/v1/assessment/question/filter-old-question-by-question-text/:section_id/:questionset_id/",
    addOldQuestion: "/api/v1/assessment/question/old-question/",
  },
  questions: {
    add: "/api/v1/assessment/question/",
    delete: "/api/v1/assessment/question/:id/",
    deleteImage: "/api/v1/assessment/question/delete-images/:type/:id/",
  },
  exams: {
    list: "/api/v1/exam/exams/",
    singleDetail: "/api/v1/exam/exam-detail/:exam_id/",
    result: "/api/v1/result/exam-result-as-per-category/",
    resultDetails: "/api/v1/result/exam-results-by-exam/:exam_id/",
    updateResult: "/api/v1/result/update-result/:result_id/",
    addResult: "/api/v1/result/add-exam-result/",
    upcoming: "/api/v1/exam/upcoming-exams-admin-view/",
    attendance: "/api/v1/exam/attendance/:id/",
    importResult: "/api/v1/result/import-marks/:exam_id/",
  },
  mock: {
    add: "/api/v1/mock-test/mock_tests/",
    detail: "/api/v1/mock-test/mock_tests/:id/",
  },
  examCenter: {
    list: "/api/v1/exam/exam-center/",
    getSingle: "/api/v1/exam/exam-center/:id/",
  },
  examRequest: {
    list: "/api/v1/exam/exam-request/:exam_id/",
    update: "/api/v1/exam/exam-request-approve/:id/",
    detail: "/api/v1/exam/exam-request-detail/:exam_id/",
    bulkUpdate: "/api/v1/exam/exam-request-bulk-approve/",
  },

  collegeProfile: {
    scholarshipList: "/api/v1/scholarship/scholarships/:type/:id/",
    courseList: "/api/v1/course/college-uni-course/:course_id/",
    schoolLevel: "/api/v1/school/school-levels/",
    scholarshipDetail: "/api/v1/scholarship/scholarship-detail/:id/",
    add: "/api/v1/scholarship/scholarship/",
  },
  applyScholarship:
    "api/v1/common/scholarship-admission-request-count/:entity_type/",

  scholarshipRequest: "/api/v1/scholarship/scholarship-request-list/:id/:type/",
  admissionRequest: "api/v1/common/apply-request/:id/:type/",
  newsArticle: {
    post: "/api/v1/common/article/:type/:id/",

    list: "/api/v1/common/article/:type/:id/",

    detail: "/api/v1/common/article-detail/:news_id/",
  },
  gallery: {
    post: "/api/v1/gallery/galleries/:type/:id/",

    detail: "/api/v1/gallery/gallery-detail/:gallery_id/",

    list: "/api/v1/gallery/galleries/:type/:id/",
  },
  FAQ: {
    list: "/api/v1/ask-and-answer/faq/:type/:id/",
    detail: "/api/v1/ask-and-answer/faq-detail/:id/",

    post: "/api/v1/ask-and-answer/faq/:type/:id/",
  },
  coursesFee: {
    post: "/api/v1/college/course-fees-college/",
    detail: "/api/v1/course/course-detail/:course_id/",
    list: "/api/v1/college/course-fees-college/:type/:id/",
    getByCollege: "/api/v1/course/college-courses/:college_id/",
    getCourseById: "/api/v1/college/course-fees-college/:id/",
  },
  askedQuestion: {
    list: "/api/v1/ask-and-answer/ask-answers/:type/:id/",

    detail: "/api/v1/ask-and-answer/ask-answers-detail/:id/",
  },
  program: {
    list: "/api/v1/school/programs/",
    detail: "/api/v1/school/programs/:id/",
    idList: "/api/v1/school/programs-by-school/:id/",
  },
  admission: {
    list: "/api/v1/school/admissions/",
    detail: "/api/v1/school/admissions/:id/",
    idList: "/api/v1/school/admissions-by-school/:id/",
  },
  rating: {
    list: "/api/v1/rating/ratings/:type/:id/",
    delete: "/api/v1/rating/ratings/:type/:id/:rating_id/",
  },
  header: {
    list: "/api/v1/common/header/:type/",

    siteTitleGet: "/api/v1/common/site-title-contents/:type/:id/:header_type/",

    siteTitleUpdate:
      "/api/v1/common/site-title-contents/:type/:id/:header_type/",
  },

  courseCMS: {
    jobAll: "/api/v1/course/job-prospectus/",
    jobAllId: "/api/v1/course/job-prospectus-list/:id/",

    deteletJob: "/api/v1/course/job-prospectus/:id/",
    // Code "why_this_course" and "criteria"
    getWithCode: "/api/v1/course/course-title-content/:code/:course_id/",
    postWithCode: "/api/v1/course/course-title-content/:code/:course_id/",
  },
  school: {
    list: "/api/v1/school/schools/",
    detail: "/api/v1/school/schools/:id/",
  },
  aboutCMS: {
    detail: "/api/v1/common/messages/:type/:id/",

    post: "/api/v1/common/messages/:type/:id/",
  },
  syllabus: {
    detail_post: "/api/v1/course/syllabus/:course_id/",
    list: "/api/v1/course/syllabus-details/list-create/:syllabus_id/",
    detail: "/api/v1/course/syllabus-details/detail/:id/",
    levelSyllabus: "/api/v1/course/syllabus/:syllabus_id/level/:level_no/",
  },
  claimRequest: {
    list: "/api/v1/common/claim-request/create-list/:entity_type/",
    detail: "/api/v1/common/claim-request/:id/",
    update: "/api/v1/common/claim-request-status/:id/",
  },
  artifacts: {
    list: "/api/v1/lms/artifacts/:entity_type/",
    detail: "/api/v1/lms/artifacts/:entity_type/:entity_id/:id/",
    post: "/api/v1/lms/artifacts/",
  },
  notes: {
    list: "/api/v1/lms/notes/:entity_type/",
    post: "/api/v1/lms/notes/",
    detail: "/api/v1/lms/notes/:entity_type/:entity_id/:id/",
  },
  examPattern: {
    list: "/api/v1/lms/exam-patterns/:entity_type/:entity_id/",
    detail: "/api/v1/lms/exam-patterns/:entity_type/:entity_id/:id/",
    post: "/api/v1/lms/exam-patterns/:entity_type/:entity_id/",
  },
  liveClass: {
    list: "/api/v1/lms/live-classes/:entity_type/",
    post: "/api/v1/lms/live-classes/",
    detail: "/api/v1/lms/live-classes/:entity_type/:entity_id/:id/",
  },
  sectionTopic: {
    list: "/api/v1/lms/section-topics/:section_syllabus_id/topics/",
    post: "/api/v1/lms/section-topics/",
    detail: "/api/v1/lms/section-topics/:id/",
  },
};

export interface SikaaiResponse<T = unknown> {
  data: T;
  status: 0 | 1;
  message: string;
}

export interface IApiResponse<T = any> {
  data: T;
  status: 0 | 1;
  message: string;
}

export interface IPaginatedResponse<T = any> {
  count: number;
  page_count: number;
  next: string;
  previous: string;
  results: T;
  success: boolean;
}

export interface IPaginatedResponseWithData<T = any> {
  data: {
    count: number;
    page_count: number;
    next: string;
    previous: string;
    results: T;
    success: boolean;
  };
}
