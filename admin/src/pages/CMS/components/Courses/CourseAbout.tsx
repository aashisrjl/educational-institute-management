import { useLocation } from "react-router-dom";
import { getTypeId } from "@sikaai/utils/string";
import { TitleComponent } from "../TitleComponent";

export const CourseAbout = () => {
  const location = useLocation();
  const { id, type } = getTypeId(location.pathname);

  return (
    <div>
      <TitleComponent
        code={"info"}
        id={id}
        type={type}
        heading="About Course"
      />
    </div>
  );
};
