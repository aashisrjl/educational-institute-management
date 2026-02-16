import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useNavigate } from "react-router-dom";

const navigateLogin = () => {
  const navigate = useNavigate();
  navigate(NAVIGATION_ROUTES.LOGIN);
};

export default navigateLogin;
