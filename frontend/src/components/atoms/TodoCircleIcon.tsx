import React from "react";

import CircleCheckIcon from "@assets/images/icons/circle-check.svg";
import CircleIcon from "@assets/images/icons/circle.svg";

interface TodoCircleIconProps {
  isCompleted: boolean;
  [x: string]: any;
}

const TodoCircleIcon: React.FC<TodoCircleIconProps> = ({
  isCompleted,
  ...props
}) => {
  return isCompleted ? (
    <CircleCheckIcon {...props} />
  ) : (
    <CircleIcon {...props} />
  );
};

export default TodoCircleIcon;
