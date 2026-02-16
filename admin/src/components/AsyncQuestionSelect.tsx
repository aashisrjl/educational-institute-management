import { getSectionQuestion } from "@sikaai/service/service-section";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import { Dispatch, SetStateAction } from "react";

import AsyncSelect from "react-select/async";

const AsyncQuestionSelect = ({
  section_id,
  questionset_id,
  setSelectedOption,
  has_child,
}: {
  section_id: string;
  questionset_id: string;
  has_child: boolean;
  setSelectedOption: Dispatch<SetStateAction<null>>;
}) => {
  const promiseOptions = async (inputValue: string) => {
    try {
      const data = await getSectionQuestion({
        searchText: inputValue,
        section_id,
        questionset_id,
        has_child,
      });
      const options = formatSelectOptions({
        data,
        labelKeys: ["question_text"],
        valueKey: "id",
      });
      console.log(data);

      return options;
    } catch (error) {
      console.log(console.error(error));
      return [];
    }
  };

  return (
    <AsyncSelect
      onChange={setSelectedOption}
      cacheOptions
      loadOptions={promiseOptions}
      defaultOptions
      isClearable
      placeholder="Search Questions"
    />
  );
};

export default AsyncQuestionSelect;
