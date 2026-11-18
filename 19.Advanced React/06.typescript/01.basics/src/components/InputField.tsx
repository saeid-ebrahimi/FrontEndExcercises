// we want the input have required label and also
// both of the value and onchange props can be either undefined or have value

import { ChangeEventHandler } from "react";

type InputProp = { value?: undefined, onChange?: undefined } | { value: string; onChange: ChangeEventHandler }
type InputFieldProps = { label: string; } & InputProp;

export const InputField = ({ label, ...props }: InputFieldProps) => {
    return (
        <div>
            <label>
                {label}
                <input {...props} />
            </label>
        </div>
    )
}