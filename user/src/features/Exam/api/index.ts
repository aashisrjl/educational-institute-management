export const EXAM_API_ENDPOINTS = {
  LIVE_QUESTION_LIST:
    '/assessment/questions/filter/:question_set_id/:section_id',
  SECTION_LIST:
    '/assessment/section/:admission_test_id/:question_set_id/admission-tests/',
  EXAM_ATTEMPT: '/result/exam-question-answer-attempt/',
  GET_EXAM_ATTEMPT_DATA: '/result/exam-question-answer-attempt/:id',
  LIVE_EXAM_DETAIL: '/exam/exam-detail/:id/',
  SUBMIT_EXAM: '/exam/exam-attempt-detail/:id',
  MOCK_QUESTION_LIST:
    '/mock-test/mock-test-filtered-questions/:question_set_id/:section_id',
  MOCK_EXAM_CHECK: 'mock-test/check-answer/:question_id/:answer_id/',
  ADD_BOOKMARK: '/assessment/bookmarks/',
};
