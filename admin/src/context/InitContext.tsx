import { IInitData, useGetInitData } from "@sikaai/service/service-dashboard";
import { FC, PropsWithChildren, createContext } from "react";

interface IInitContext {
  data: IInitData | undefined;
  isLoading: boolean;
  dataRefetch: () => void;
}

export const InitDataContext = createContext<IInitContext | null>(null);
const InitDataProvider: FC<PropsWithChildren> = props => {
  const { data, isLoading, refetch } = useGetInitData();

  return (
    <InitDataContext.Provider
      value={{
        data,
        isLoading,
        dataRefetch: refetch,
      }}
    >
      {props.children}
    </InitDataContext.Provider>
  );
};

export default InitDataProvider;
