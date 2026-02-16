import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";

export interface IRolesList {
  id: number;
  name: string;
  code: string;
  workspace: string;
}

const getRolesList = () => {
  return httpClient.get<IApiResponse<IRolesList[]>>(
    pathWithTrailingSlash(api.role.list)
  );
};

const useGetRolesList = () => {
  return useQuery([api.role.list], () => getRolesList(), {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getRoleDetail = (id?: string) => {
  return httpClient.get<IApiResponse<IRolesList>>(
    pathWithTrailingSlash(api.role.update, { id: id ?? "" })
  );
};

const useGetRoleDetail = (id?: string) => {
  return useQuery([api.role.update, id], () => getRoleDetail(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

const updateRole = (data: IRolesList) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.role.update, { id: data.id.toString() }),
    data
  );
};

const useUpdateRole = () => {
  const queryClient = useQueryClient();
  return useMutation([api.role.update], updateRole, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.role.list]);
    },
  });
};

export interface IAddRole {
  name: string;
  code: string;
  workspace: string;
}

const addRole = (data: IAddRole) => {
  return httpClient.post(pathWithTrailingSlash(api.role.list), data);
};

const useAddRole = () => {
  const queryClient = useQueryClient();
  return useMutation(addRole, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.role.list]);
    },
  });
};

const deleteRole = (id: string) => {
  return httpClient.delete(pathWithTrailingSlash(api.role.update, { id }));
};

const useDeleteRole = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteRole, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.role.list]);
    },
  });
};

export interface IAvailablePermission {
  id: number;
  name: string;
  code: string;
  available_permissions: string[];
}

const getAvailablePermission = () => {
  return httpClient.get<IApiResponse<IAvailablePermission[]>>(
    api.permission.available
  );
};

const useGetAvailablePermission = () => {
  return useQuery([api.permission.available], () => getAvailablePermission(), {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getRoleBasedPermission = ({ role }: { role: string }) => {
  return httpClient.get<IApiResponse<IAvailablePermission[]>>(
    pathWithTrailingSlash(api.permission.roledBasedModule, { role })
  );
};

const useGetRoleBasedPermissionModule = ({ role }: { role: string }) => {
  return useQuery(
    [api.permission.roledBasedModule, role],
    () => getRoleBasedPermission({ role }),
    {
      enabled: !!role,
      select: data => data?.data?.data,
    }
  );
};

// Get List of permission for particular module

interface IPermissionModule {
  id: number;
  permissions: string[];
  role: number;
  role_code: string;
  module: number;
  module_code: string;
}

const getPermissionsModule = ({
  module_id,
  role_id,
}: {
  role_id?: string;
  module_id?: string;
}) => {
  return httpClient.get<IApiResponse<IPermissionModule>>(
    pathWithTrailingSlash(api.permission.module, {
      role_id: role_id ?? "",
      module_id: module_id ?? "",
    })
  );
};

const useGetPermissionModule = ({
  module_id,
  role_id,
}: {
  role_id?: string;
  module_id?: string;
}) => {
  return useQuery(
    [api.permission.module, module_id, role_id],
    () => getPermissionsModule({ module_id, role_id }),
    {
      enabled: !!module_id && !!role_id,
      select: data => data.data.data,
    }
  );
};

const getUnassignedRole = ({ role }: { role: string }) => {
  return httpClient.get<IApiResponse<IPermissionModule>>(
    pathWithTrailingSlash(api.permission.unAssignedRole, { role: role })
  );
};

const useGetUnassignedRole = ({ role }: { role: string }) => {
  return useQuery(
    [api.permission.unAssignedRole, role],
    () => getUnassignedRole({ role }),
    {
      select: data => data?.data?.data,
    }
  );
};

// Get module Detail

const getModuleDetail = (id?: string) => {
  return httpClient.get<IApiResponse<IAvailablePermission>>(
    pathWithTrailingSlash(api.permission.moduleDetail, { id: id ?? "" })
  );
};

const useGetModuleDetail = (id?: string) => {
  return useQuery(
    [api.permission.moduleDetail, id],
    () => getModuleDetail(id),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

export interface IAddPermission {
  permissions?: string[];
  role: string;
  module: string;
}

const addModulePermission = (data: IAddPermission) => {
  return httpClient.post(api.permission.addPermission, data);
};

const useAddModulePermission = () => {
  const queryClient = useQueryClient();
  return useMutation(addModulePermission, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.permission.roledBasedModule]);
      queryClient.invalidateQueries([api.permission.module]);
      queryClient.invalidateQueries([api.permission.unAssignedRole]);
      toastSuccess("Permission Added Successfully!");
    },
  });
};

const deleteModulePermission = ({
  role,
  module,
}: {
  role: string;
  module: string;
}) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.permission.update, {
      role_id: role,
      module_id: module,
    })
  );
};

const useDeleteModulePermission = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteModulePermission, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.permission.roledBasedModule]);
      queryClient.invalidateQueries([api.permission.module]);
      queryClient.invalidateQueries([api.permission.unAssignedRole]);
      toastSuccess("Permission Removed Successfully!");
    },
  });
};

const updateModulePermission = (data: IAddPermission) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.permission.update, {
      role_id: data.role,
      module_id: data.module,
    }),
    data
  );
};

const useUpdateModulePermission = () => {
  const queryClient = useQueryClient();
  return useMutation(updateModulePermission, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.permission.roledBasedModule]);
      queryClient.invalidateQueries([api.permission.module]);
      toastSuccess("Permission Updated Successfully!");
    },
  });
};

export {
  useAddModulePermission,
  useAddRole,
  useDeleteRole,
  useGetAvailablePermission,
  useGetModuleDetail,
  useGetPermissionModule,
  useGetRoleBasedPermissionModule,
  useGetRoleDetail,
  useGetRolesList,
  useGetUnassignedRole,
  useUpdateModulePermission,
  useUpdateRole,
  useDeleteModulePermission,
};
