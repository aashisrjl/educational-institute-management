import { AxiosError } from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useNavigate } from "react-router-dom";
import { api } from "./service-api";
import { httpClient } from "./service-axois";
import { toastFail, toastSuccess } from "./service-toast";
import TokenService, {
  ITokenDetails,
  Role,
  TokenDetails,
} from "./service-token";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";

export interface LoginDetails {
  email: string;
  password: string;
}

export const authTokenKey = "authToken";
const authTokenDetails = "authTokenDetails";

const initLogin = (loginData: LoginDetails) => {
  return httpClient.post<{ data: TokenDetails }>(api.user.login, loginData, {
    disableAuth: true,
  });
};

const useLoginMutation = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation(initLogin, {
    // TODO: remove this any
    onSuccess: (response: any) => {
      const tokens = {
        access_token: response.data.data.access,
        refresh_token: response.data.data.refresh,
      };
      const role = TokenService.getTokenDetailFromArg(
        tokens.access_token
      )?.role;

      if (role === Role.Student) {
        return toastFail("You arent allowed to login");
      }
      TokenService.setToken(tokens);
      queryClient.setQueryData(authTokenKey, () => true);
      toastSuccess("Login Successful");
      navigate(NAVIGATION_ROUTES.DASHBOARD, { replace: true });
      window.location.reload();
    },
    onError: error => {
      const loginErr = error as AxiosError<{ message: string; error: string }>;
      toastFail(
        loginErr.response?.data?.message ??
          loginErr.response?.data?.error ??
          "Email or Password incorrect !"
      );
    },
  });
};

/**
 * Check if user is authenticated
 * @returns boolean
 */

const useLogoutMutation = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  navigate("/");
  queryClient.setQueryData(authTokenKey, () => false);
  TokenService.clearToken();
  queryClient.clear();
  queryClient.removeQueries();
};

const checkAuthentication = () => {
  if (TokenService.isAuthenticated()) {
    return Promise.resolve(true);
  }
  return Promise.resolve(false);
};

const useAuthentication = () => {
  const queryClient = useQueryClient();

  return useQuery([authTokenKey], checkAuthentication, {
    onSuccess: () => {
      const tokenDetails = TokenService.getTokenDetails();
      if (tokenDetails) {
        queryClient.setQueryData<ITokenDetails>(authTokenDetails, tokenDetails);
      }
    },
  });
};

export { useLoginMutation, useAuthentication, useLogoutMutation };
