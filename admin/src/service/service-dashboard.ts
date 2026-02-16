import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useQuery } from "react-query";
import { api, IApiResponse, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";

export interface IStudentDetails {
  email: string;
  full_name: string;
  address: string;
  profile_picture: any;
  phone_number: string;
  created_at: string;
}

export interface IDashboardCard {
  active_students: number;
  total_questions: number;
  pending_forum_replies: number;
  active_advertisements: number;
  premium_advertisements: number;
  advance_advertisements: number;
  basic_advertisements: number;
  monthly_onboard_students: any;
}
const getStudent = (filter: string) => {
  return httpClient.get<SikaaiResponse<IStudentDetails[]>>(
    api.dashboard.get + filter
  );
};

const useGetStudent = (filter: string) => {
  return useQuery([api.dashboard.get, filter], () => getStudent(filter), {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getDashboardCard = () => {
  return httpClient.get<SikaaiResponse<IDashboardCard[]>>(
    api.dashboard.card.get
  );
};
const useGetDashboardCard = () => {
  return useQuery(api.dashboard.card.get, getDashboardCard, {
    select: ({ data }) => data?.data?.[0],
    // onError: (e: ErrorResponseData) => {
    // responseErrorHandler(e);
    // },
  });
};

// Admin Dashboard

export interface IAdminDashboard {
  active_students_count: string;
  total_college_count: string;
  total_school_count: string;
  total_course_count: string;
  claim_requests: string;
  mock_exam_count: string;
  admission_test_count: string;
  askandanswer_by_college: string;
  upcoming_exam_admission_test: string;
  pending_examination_approval: {
    exam__id: string;
    exam__name: string;
    pending_count: number;
  }[];
  type_exam_count: {
    physical: number;
    online: number;
  };
}

const getAdminDashboard = () => {
  return httpClient.get<IApiResponse<IAdminDashboard>>(api.dashboard.admin);
};

const useGetAdminDashboard = ({ enabled }: { enabled: boolean }) => {
  return useQuery([api.dashboard.admin], getAdminDashboard, {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
    enabled,
  });
};

interface IAdminBarGraphData {
  [key: string]: string;
}

const getAdminBarData = (period: string) => {
  return httpClient.get<IApiResponse<IAdminBarGraphData[]>>(
    api.dashboard.getAdminBar,
    {
      params: {
        period,
      },
    }
  );
};

const useGetAdminBarData = (period: string) => {
  return useQuery(
    [api.dashboard.admin, period],
    () => getAdminBarData(period),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

export interface IInitDataPermission {
  courseMaster: string[];
  admin_dashboard: string[];
  live_exam: string[];
  mock_exam: string[];
  examCenter: string[];
  schoolMaster: string[];
  college_cms: string[];
  university_cms: string[];
  school_cms: string[];
  course_cms: string[];
  universityMaster: string[];
  collegeMaster: string[];
  user_management: string[];
  admission_test: string[];
  upcoming_exam: string[];
  claim_request_college: string[];
  claim_request_school: string[];
  apply_request_college: string[];
  apply_request_school: string[];
  course_lms: string[];
  admission_test_lms: string[];
}
export interface IInitData {
  name: string;
  id: string;
  role: string;
  permissions: IInitDataPermission;
}

const getInitData = () => {
  return httpClient.get<IApiResponse<IInitData>>(api.init);
};

const useGetInitData = () => {
  return useQuery([api.init], getInitData, {
    select: data => data.data.data,
    staleTime: Infinity,
  });
};

// College

export interface IApplyRequest {
  id: number;
  created_at: string;
  updated_at: string;
  entity_id: number;
  entity_type: string;
  user_id: number;
  classification_id: number;
  classification_type: string;
  parent_name: string;
  parent_phone_number: string;
  status: string;
}

export interface IScholarship {
  id: number;
  created_at: string;
  updated_at: string;
  user_id: number;
  student_name: string;
  scholarship_id: number;
  scholarship_name: string;
  scholarship_type: string;
  parent_name: string;
  parent_contact: string;
  status: string;
}

interface ICollegeDashboard {
  total_view_count: number;
  average_rating_count: number;
  scholarship_count: number;
  total_apply_request_count: number;
  pending_reply_ask_and_answer_qna: {
    id: number;
    created_at: string;
    updated_at: string;
    entity_id: number;
    entity_type: string;
    ask_user_id: number;
    ask_text: string;
    answer_text: string;
    answer_user_id: string;
  }[];
  apply_request: IApplyRequest[];
  scholarship: IScholarship[];
}

const getInstDashboard = (id: string, url: string) => {
  return httpClient.get<IApiResponse<ICollegeDashboard>>(
    pathWithTrailingSlash(url, { inst_id: id })
  );
};

const useGetInstDashboard = (id: string, inst: string) => {
  const url = inst === "school" ? api.dashboard.school : api.dashboard.college;
  return useQuery(
    [api.dashboard.college, inst, id],
    () => getInstDashboard(id, url),
    {
      select: ({ data }) => data.data,
      enabled: !!id && !!inst,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

interface ILineChartData {
  name: string;
  scholarshipRequest: number;
  admissionRequest: number;
}

const getLineChartData = ({
  id,
  type,
  period,
}: {
  id: string;
  type: string;
  period: string;
}) => {
  return httpClient.get<IApiResponse<ILineChartData[]>>(
    pathWithTrailingSlash(api.dashboard.lineChart, {
      entity_id: id,
      entity_type: type,
    }),
    {
      params: {
        period,
      },
    }
  );
};

const useGetLineChartData = ({
  id,
  period,
  type,
}: {
  id: string;
  type: string;
  period: string;
}) => {
  return useQuery(
    [api.dashboard.lineChart, period, id, type],
    () => getLineChartData({ id, type, period }),
    {
      select: data => data.data.data,
    }
  );
};

export interface IPopularCourse {
  classification_id: number;
  value: number;
  name: string;
}

const getPopularCourse = ({
  college_id,
  year,
}: {
  college_id: string;
  year: string;
}) => {
  return httpClient.get<IApiResponse<IPopularCourse[]>>(
    pathWithTrailingSlash(api.dashboard.topCollege, {
      college_id,
      year,
    })
  );
};

const useGetPopularCourse = ({
  college_id,
  year,
}: {
  college_id: string;
  year: string;
}) => {
  return useQuery(
    [api.dashboard.topCollege, college_id, year],
    () => getPopularCourse({ college_id, year }),
    {
      select: data => data.data.data,
      enabled: !!college_id && !!year,
    }
  );
};

export {
  useGetStudent,
  useGetDashboardCard,
  useGetAdminDashboard,
  useGetAdminBarData,
  useGetInstDashboard,
  useGetPopularCourse,
  useGetLineChartData,
  useGetInitData,
};
