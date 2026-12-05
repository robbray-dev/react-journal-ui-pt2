import './CalendarSection.css'
import Calendar from 'react-calendar';
import React, { useState } from 'react';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

function counting(s: number) {
    s = s + 1;
}

function test(value: Value, event: React.MouseEvent<HTMLButtonElement>) {

    console.log(value?.toString);
}

function CalendarSection() {
    const s: number = 2;
    const date1 = new Date("December 17, 1995 03:24:00");
    
    const [value, onChange] = useState<Value>(new Date());
    return (
        <div id="calendar-div">
            <h2>
                Calendar
            </h2>
            {/* I need to figure out how this onChange={onChange} works. What exactly am I assinging here*/}
            <Calendar onChange={test} value={value} />
            <h3> Date is { value?.toString() }</h3>
            { /*
            i need to get the selected date and persist that data
            into the selected date field in the entry display component.

            getting data from some user action, clicking on a date,
            passing that data up to another component
            using that data in a specific field in that component,
            rerender the dom to show the user data in the html.
            */}
        </div>
    );
}

export default CalendarSection;