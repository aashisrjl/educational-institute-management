import { Flex, IconButton, Tooltip } from "@chakra-ui/react";

import {
  SettingTableIcon,
  EditIcon,
  TrashIcon,
  EyeIcon,
  QuestionIcon,
  BuildingIcon,
  LinkIcon,
  QuestionSet,
  Section,
  AdmitCard,
  ExamResult,
} from "@sikaai/assets/svgs";
import { sikaai_colors } from "@sikaai/theme/color";

const TableActions = ({
  onLink,
  onEdit,
  onView,
  onDelete,
  onSetting,
  onShowQues,
  onViewCollege,
  onQuestionSet,
  onSectionView,
  onRequestView,
  onResultView,

  onDisableEdit,
  onDisableDelete,
  onDisableView,
  onDisableSetting,
  onDisableShowQues,
}: ITableActions) => {
  return (
    <Flex justifyItems="center" alignItems="center" justifyContent={"center"}>
      {!!onView && (
        <Tooltip
          hasArrow
          label="View"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            disabled={onDisableView}
            width={"20px"}
            aria-label="settings"
            bgColor={"transparent"}
            icon={<EyeIcon />}
            onClick={onView}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}

      {!!onResultView && (
        <Tooltip
          hasArrow
          label="View Results"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            disabled={onDisableView}
            width={"20px"}
            aria-label="result"
            bgColor={"transparent"}
            icon={<ExamResult />}
            onClick={onResultView}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}

      {!!onRequestView && (
        <Tooltip
          hasArrow
          label="View Request"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            disabled={onDisableView}
            width={"20px"}
            aria-label="admintcard"
            bgColor={"transparent"}
            icon={<AdmitCard />}
            onClick={onRequestView}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}

      {!!onSectionView && (
        <Tooltip
          hasArrow
          label="View Section"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            disabled={onDisableView}
            width={"20px"}
            aria-label="settings"
            bgColor={"transparent"}
            icon={<Section />}
            onClick={onSectionView}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}

      {!!onQuestionSet && (
        <Tooltip
          hasArrow
          label="View Question Set"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            // disabled={onDisableView}
            width={"20px"}
            aria-label="settings"
            bgColor={"transparent"}
            icon={<QuestionSet />}
            onClick={onQuestionSet}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}

      {!!onLink && (
        <Tooltip
          hasArrow
          label="Link"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            disabled={onDisableEdit}
            width={"20px"}
            aria-label="settings"
            bgColor={"transparent"}
            onClick={onLink}
            icon={<LinkIcon />}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}

      {!!onEdit && (
        <Tooltip
          hasArrow
          label="Edit"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            disabled={onDisableEdit}
            width={"20px"}
            aria-label="settings"
            bgColor={"transparent"}
            onClick={onEdit}
            icon={<EditIcon />}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}

      {!!onSetting && (
        <Tooltip
          hasArrow
          label="Subjects"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            disabled={onDisableSetting}
            width={"20px"}
            aria-label="subjects"
            bgColor={"transparent"}
            onClick={onSetting}
            icon={<SettingTableIcon />}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}

      {!!onShowQues && (
        <Tooltip
          hasArrow
          label="Add question"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            disabled={onDisableShowQues}
            width={"20px"}
            aria-label="settings"
            bgColor={"transparent"}
            icon={<QuestionIcon />}
            onClick={onShowQues}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}
      {!!onViewCollege && (
        <Tooltip
          hasArrow
          label="colleges"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            disabled={onDisableDelete}
            width={"20px"}
            aria-label="settings"
            bgColor={"transparent"}
            icon={<BuildingIcon />}
            onClick={onViewCollege}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}

      {!!onDelete && (
        <Tooltip
          hasArrow
          label="Delete"
          bg={sikaai_colors.tooltip_gray}
          color={sikaai_colors.white}
        >
          <IconButton
            disabled={onDisableDelete}
            width={"20px"}
            aria-label="settings"
            bgColor={"transparent"}
            icon={<TrashIcon />}
            onClick={onDelete}
            sx={{
              "&:hover": {
                bgColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
              "&:disabled": {
                background: "none !important",
              },
            }}
          />
        </Tooltip>
      )}
    </Flex>
  );
};
interface ITableActions {
  onLink?: () => void;
  onEdit?: () => void;
  onView?: () => void;
  onDelete?: () => void;
  onSetting?: () => void;
  onShowQues?: () => void;
  onViewCollege?: () => void;
  onQuestionSet?: () => void;
  onSectionView?: () => void;
  onRequestView?: () => void;
  onResultView?: () => void;
  // To disable button for some user: pass boolean value to the disable props
  onDisableEdit?: boolean;
  onDisableView?: boolean;
  onDisableDelete?: boolean;
  onDisableSetting?: boolean;
  onDisableShowQues?: boolean;
}

export default TableActions;
