import { useState } from "react"
import { DatePicker } from "./date-picker";

export const Wrapper = () => {
    const [date, setDate] = useState<Date | null>(null);

    return (
        <DatePicker
            label={"Select The Payment Date"}
            value={date?.toString()}
            onChange={(date: Date | null) => { date ? setDate(date) : null }}
        />
    )
}