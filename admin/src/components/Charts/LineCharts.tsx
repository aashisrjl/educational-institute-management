import {
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { LineChartDataType } from "./types";
import { CustomLegends } from "./CustomLegends";

export const LineCharts = ({
  data,
  colors,
  dataKey,
}: {
  data?: LineChartDataType[];
  colors: string[];
  dataKey: string[];
}) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 45,
        }}
      >
        <XAxis
          dataKey="name"
          axisLine={true}
          tickLine={false}
          padding={{ left: 30 }}
        />
        <YAxis axisLine={true} tickLine={false} domain={[0, "dataMax+10"]} />
        <Tooltip />

        <Legend
          content={<CustomLegends />}
          layout="centric"
          verticalAlign="top"
          align="right"
        />
        <Line
          type="monotone"
          dataKey={dataKey[0]}
          stroke={colors[0]}
          strokeWidth={"2px"}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey={dataKey[1]}
          stroke={colors[1]}
          strokeWidth={"2px"}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
