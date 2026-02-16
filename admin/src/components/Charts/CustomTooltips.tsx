import { titleCase } from "@sikaai/utils/string";

const CustomLineTooltip = (data: object) => {
  console.log(data);
  const { active, payload, label } = data as any;
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="label">{`${titleCase(label[0])} : ${
          payload[0].value
        }`}</p>
        <p className="label">{`${titleCase(label[0])} : ${
          payload[1].value
        }`}</p>
      </div>
    );
  }

  return null;
};

export default CustomLineTooltip;
