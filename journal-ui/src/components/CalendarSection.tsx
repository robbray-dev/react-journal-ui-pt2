import './CalendarSection.css'
import Calendar from 'react-calendar';
import React, { useState } from 'react';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

export type exProps = {
    dDay: Date;

    dNumber: number;
}

function CalendarSection() {
    // it may be that the onChange prop carries the functionality and not test,
    //  test is passed to the onChange prop/function to update the state variable, value.
    
    // knowing everything is what abstraction solves. Love abstraction(sometimes)
    const [value, test] = useState<Value>(new Date());
    
    // i want to see how the "onChangeProps" in the calendar node module becomes instantiated.
    const exObject: exProps = {
        dDay: dDayProps,
        dNumber: dNumberProps
    };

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