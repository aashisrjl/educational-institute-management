import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { toFormData } from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";

export interface ICourseSubjectsRes {
  id: number;
  name: string;
  code?: string;
  description?: string;
  service?: number;
  course_link: string;
  is_active: boolean;
  created_at?: string;
  thumbnail: string;
}

export interface ICourseSubjectsReq {
  id: string;
  name: string;
  description?: string;
  course_link: string;
  is_active: boolean;
  thumbnail: File;
}

const getCourseSubjects = () => {
  return httpClient.get<SikaaiResponse<ICourseSubjectsRes[]>>(
    api.subjects.itTraining.get
  );
};

const useGetCourseSubjects = () => {
  return useQuery([api.subjects.itTraining.get], getCourseSubjects, {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateCourseSubjects = (subjectDetails: Partial<ICourseSubjectsReq>) => {
  return httpClient.patch<SikaaiResponse<ICourseSubjectsReq>>(
    api.subjects.itTraining.patch.replace(
      "{id}",
      (subjectDetails.id as unknown as number).toString()
    ),
    toFormData(subjectDetails)
  );
};

const useUpdateCourseSubjects = () => {
  const queryClient = useQueryClient();
  return useMutation(updateCourseSubjects, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.subjects.itTraining.get);
      toastSuccess("Subjects updated successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const createSubjects = (subjectDetails: ICourseSubjectsReq) => {
  return httpClient.post(
    api.subjects.itTraining.post,
    toFormData(subjectDetails)
  );
};

const useCreateSubjects = () => {
  const queryClient = useQueryClient();
  return useMutation(createSubjects, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.subjects.itTraining.get);
      toastSuccess("Subjects created sucessfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteSubjects = (id: string) => {
  return httpClient.delete(api.subjects.itTraining.delete.replace("{id}", id));
};

const useDeleteSubjects = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteSubjects, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.subjects.itTraining.get);
      toastSuccess("Subject deleted sucessfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useGetCourseSubjects,
  useUpdateCourseSubjects,
  useCreateSubjects,
  useDeleteSubjects,
};
