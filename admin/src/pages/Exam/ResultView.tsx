import { useLocation, useParams } from "react-router-dom";
import PhysicalResult from "./PhysicalResult";
import OnlineResult from "./OnlineResult";
import { useGetResultByExam } from "@sikaai/service/service-exam";
import { Spinner } from "@chakra-ui/react";

interface LocationState {
  type: "ph" | "on";
  is_published: string;
}

const ResultView = () => {
  const { type, is_published } = useLocation().state as LocationState;
  const { exam_id } = useParams() as {
    exam_id: string;
  };
  const { data, isLoading } = useGetResultByExam(exam_id, is_published);

  if (isLoading) return <Spinner />;
  if (!data) return <>Something Went Wrong!</>;
  return (
    <>
      {type === "ph" && (
        <PhysicalResult
          data={data}
          is_published={is_published === "true" ? true : false}
        />
      )}

      {type === "on" && (
        <OnlineResult
          data={data}
          is_published={is_published === "true" ? true : false}
        />
      )}
    </>
  );
};

export default ResultView;
