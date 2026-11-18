// extending props with helpers

import { ComponentPropsWithoutRef } from "react";

interface IButtonProps extends ComponentPropsWithoutRef<'button'> {

}
export const Button = ({ children, onClick, type }: IButtonProps) => {
  return <button onClick={onClick} type={type}>{children}</button>;
};
