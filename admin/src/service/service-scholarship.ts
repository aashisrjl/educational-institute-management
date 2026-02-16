import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { generatePath } from "react-router-dom";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import { toastSuccess } from "./service-toast";

export interface ICollegeScholarships {
  id: number;
  classification_id: string;

  title: string;
  deadline: string;
  description: string;
  is_active: boolean;
}

const getAllCollegeScholarship = ({
  id,
  type,
}: {
  id: string;
  type: string;
}) => {
  return httpClient.get<IApiResponse<ICollegeScholarships[]>>(
    pathWithTrailingSlash(api.collegeProfile.scholarshipList, {
      id,
      type,
    })
  );
};

const useGetCollegeScholarship = ({
  id,
  type,
}: {
  id: string;
  type: string;
}) => {
  return useQuery(
    [api.collegeProfile.scholarshipList, id],
    () => getAllCollegeScholarship({ id, type }),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

interface ICollegeCourse {
  id: number;
  name: string;
  code: string;
  university: number;
  university_name: string;
  description: string;
  is_deleted: boolean;
}

const getCourseByCollege = (id: string) => {
  return httpClient.get<IApiResponse<ICollegeCourse[]>>(
    pathWithTrailingSlash(api.collegeProfile.courseList, {
      course_id: id,
    })
  );
};

const useGetCourseByCollege = ({ id, type }: { id: string; type: string }) => {
  return useQuery(
    [api.collegeProfile.courseList, id, type],
    () => getCourseByCollege(id),
    {
      enabled: type === "college",
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

interface ISchoolLevel {
  id: string;
  name: string;
}

const getLevelBySchool = () => {
  return httpClient.get<IApiResponse<ISchoolLevel[]>>(
    api.collegeProfile.schoolLevel
  );
};

const useGetLevelBySchool = ({ type }: { type: string }) => {
  return useQuery(
    [api.collegeProfile.schoolLevel, type],
    () => getLevelBySchool(),
    {
      select: ({ data }) => data.data,
      enabled: type === "school",
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getSingleScholarship = (id: string) => {
  return httpClient.get<IApiResponse<ICollegeScholarships>>(
    generatePath(api.collegeProfile.scholarshipDetail, { id })
  );
};

const useGetScholarshipDetail = (id: string) => {
  return useQuery(
    [api.collegeProfile.scholarshipDetail, id],
    () => getSingleScholarship(id),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

interface IAddScholarship {
  title: string;
  deadline: string;
  description: string;
  college_id?: string;
  classification_id?: string;
  classification_type?: string;
}

const updateSingleScholarship = ({
  id,
  data,
}: {
  id: string;
  data: IAddScholarship;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.collegeProfile.scholarshipDetail, { id }),
    data
  );
};

const useUpdateSingleScholarship = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleScholarship, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.collegeProfile.scholarshipList]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addScholarship = ({
  data,
  id,
  type,
}: {
  data: IAddScholarship;
  type: string;
  id: string;
}) => {
  return httpClient.post(
    pathWithTrailingSlash(api.collegeProfile.scholarshipList, {
      type,
      id,
    }),
    data
  );
};

const useAddScholarship = () => {
  const queryClient = useQueryClient();
  return useMutation(addScholarship, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.collegeProfile.scholarshipList);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteScholarship = (id: string) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.collegeProfile.scholarshipDetail, { id })
  );
};

const useDeteleScholarship = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteScholarship, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.collegeProfile.scholarshipList);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

interface IScholarshipRequest {
  id: number;
  user: number;
  student_name: string;
  email: string;
  address: string;
  contact: string;
  parent_name: string;
  parent_contact: string;
  scholarship: number;
  scholarship_type: string;
  status: string;
  created_at: string;
}

const getScholarshipRequest = ({ id, type }: { id: string; type: string }) => {
  return httpClient.get<IApiResponse<IScholarshipRequest[]>>(
    pathWithTrailingSlash(api.scholarshipRequest, {
      id,
      type,
    })
  );
};

const useGetScholarshipRequest = ({
  id,
  type,
}: {
  id: string;
  type: string;
}) => {
  return useQuery(
    [api.scholarshipRequest, id, type],
    () => getScholarshipRequest({ id, type }),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

interface IAdmissionRequest {
  id: number;
  classification_id: number;
  classification_type: string;
  user: number;
  full_name: string;
  parent_name: string;
  parent_phone_number: string;
  status: string;
  classification_title: string;
  email: string;
}

const getAdmissionRequest = ({ id, type }: { id: string; type: string }) => {
  return httpClient.get<IApiResponse<IAdmissionRequest[]>>(
    pathWithTrailingSlash(api.admissionRequest, {
      id,
      type,
    })
  );
};

const useGetAdmissionRequest = ({ id, type }: { id: string; type: string }) => {
  return useQuery(
    [api.admissionRequest, id, type],
    () => getAdmissionRequest({ id, type }),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

interface IApplyScholarship {
  name: string;
  address: string;
  count_data: {
    scholarship_total_count: number;
    scholarship_pending_count: number;
    scholarship_approved_count: number;
    apply_request_total_count: number;
    apply_request_pending_count: number;
    apply_request_approved_count: number;
  };
}

const getApplyScholarship = (type: string) => {
  return httpClient.get<IApiResponse<IApplyScholarship[]>>(
    pathWithTrailingSlash(api.applyScholarship, {
      entity_type: type,
    })
  );
};

const useGetApplyScholarship = (type: string) => {
  return useQuery(
    [api.applyScholarship, type],
    () => getApplyScholarship(type),
    {
      select: data => data.data.data,
    }
  );
};

export {
  useGetCollegeScholarship,
  useGetCourseByCollege,
  useGetScholarshipDetail,
  useUpdateSingleScholarship,
  useAddScholarship,
  useDeteleScholarship,
  useGetLevelBySchool,
  useGetApplyScholarship,
  useGetScholarshipRequest,
  useGetAdmissionRequest,
};
