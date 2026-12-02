import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.min.css";

type DatePickerProps = {
    label: string;
    value?: string;
    onChange: (date: Date | null) => void;
};

export const DatePicker = (props: DatePickerProps) => {
    const { label, value, onChange } = props;

    return (
        <div className={"container"}>
            {label && <label>{label}</label>}
            <div>
                <ReactDatePicker value={value} onChange={onChange} />
            </div>
        </div>
    )
}