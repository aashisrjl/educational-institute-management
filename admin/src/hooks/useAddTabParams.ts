import { convertObjectToQueryParams } from "@sikaai/utils/queryParams";
import { useLocation, useSearchParams } from "react-router-dom";

export const useAddTabParams = ({ tabKey }: { tabKey: string }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const params = searchParams.get(tabKey);

  const setParams = ({ value }: { value: string | number }) => {
    const params = convertObjectToQueryParams({
      [tabKey]: value,
    });
    /*
    setting location state as well. As setting the searchparams
    completely changes the url and we lose the state    
    */
    setSearchParams(params, { replace: true, state: location.state });
  };
  return {
    indexTab: params ? +params : 0,
    setParams,
  };
};
