import React from "react";

import "./button.style.css";

const Button = ({
  type = "button",
  handleClick,
  classes = "",
  children,
  ...otherProps
}) => {
  return (
    <>
      <button
        className={classes}
        type={type}
        onClick={handleClick}
        {...otherProps}
      >
        {children}
      </button>
    </>
  );
};

export default Button;
