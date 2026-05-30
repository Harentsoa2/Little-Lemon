import React from "react";
import { useFormikContext } from "formik";

import "./formik-textarea.style.css";

const FormikTextarea = ({ name, label }) => {
  const { getFieldProps, touched, errors } = useFormikContext();

  return (
    <>
      <label htmlFor={name}>{label}</label>
      <textarea
        id={name}
        name={name}
        {...getFieldProps(name)}
        className={touched[name] && errors[name] ? "rpl-input-error" : null}
        aria-label={label}
        aria-invalid={Boolean(touched[name] && errors[name])}
        aria-describedby={`${name}Error`}
      />
      {touched[name] && errors[name] ? (
        <span id={`${name}Error`} className="rpl-error-message">
          {errors[name]}
        </span>
      ) : null}
    </>
  );
};

export default FormikTextarea;
