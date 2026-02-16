import { InitDataContext } from "./InitContext";
import { useContext } from "react";

export const useInitData = () => useContext(InitDataContext);
