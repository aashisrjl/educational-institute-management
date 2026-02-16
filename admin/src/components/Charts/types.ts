import { IPopularCourse } from "@sikaai/service/service-dashboard";

export type LabelType = {
  title: string;
  description: string;
};

export type PieChartColorsType = {
  start: string;
  end: string;
};

export type LabelPropsType = {
  label: LabelType;
  diameter: string | number;
  topPosition: string | number | object;
};

export type PieChartPropsType = {
  hasLegend: boolean;
  data: IPopularCourse[];
  colors?: PieChartColorsType[];
  label?: { title: string; description: string };
  innerRadius: number;
  outerRadius: number;
  height: number | string | object;
  labelProps?: LabelPropsType;
  nonGradColors?: string[];
};

export type LineChartDataType = {
  name: string;
  scholarshipRequest: number;
  admissionRequest: number;
};
