import { MoveUp, CircleCheckBig, Hourglass } from "lucide-react";

export const DefaultStatus = ({ label, number, type }) => {
  const iconSize = "1rem";
  const iconType = () => {
    if (type === "total") {
      return <MoveUp size={iconSize} />;
    }
    if (type === "answered") {
      return <CircleCheckBig size={iconSize} />;
    }
    if (type === "pending") {
      return <Hourglass size={iconSize} />;
    } else {
      return "";
    }
  };
  const typeColor = () => {
    if (type === "total") {
      return "text-cyan-500";
    }
    if (type === "answered") {
      return "text-green-400";
    }
    if (type === "pending") {
      return "text-orange-400";
    } else {
      return "";
    }
  };
  return (
    <div className={`grid py-2 gap-2 ${typeColor()}`}>
      <label className="text-sm">{label}</label>
      <div className="flex gap-2 justify-center items-center">
        <div className="text-3xl">{number}</div>
        <div>{iconType()}</div>
      </div>
    </div>
  );
};
