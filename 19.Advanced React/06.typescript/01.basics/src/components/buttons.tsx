import { ComponentProps } from "react";

type ButtonTypes = Record<string, ComponentProps<"button">>
const buttonProps = {
  submit: {
    className: "submit-btn",
    type: "submit",
    // notAllowedProperty: "anything",
  },
  reset: {
    className: "reset-btn",
    type: "reset",
    // notAllowedProperty: "anything",
  },
  skip: {
    className: "skip-btn",
    type: "button",
    // notAllowedProperty: "anything",
  },
} satisfies ButtonTypes; // if we use "as ButtonTypes" it won't have autocomplete

type ButtonProps = {
  variant: keyof typeof buttonProps;
};

const Button = (props: ButtonProps) => {
  return <button {...buttonProps[props.variant]}>Click me!</button>;
};

export default Button;
