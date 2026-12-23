import './CalendarSection.css'
import Calendar from 'react-calendar';
import React, { useEffect, useState } from 'react';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];



export type CalendarSectionProps = {
    parentCallback: ((value: Value) => void);
}

// TODO: figure out the property and : mess in the typescript playground. figure out why this would be useful and confirm whats going on

function CalendarSection(props: CalendarSectionProps) {

    // whenever onChange runs, run the props callback.
    // have to bind an event to a html element.

    // it may be that the onChange prop carries the functionality and not test,
    //  test is passed to the onChange prop/function to update the state variable, value.
    
    // knowing everything is what abstraction solves. Love abstraction(sometimes)
    const [value, onChange] = useState<Value>(new Date());

    const { parentCallback } = props;
    useEffect(() => {
        parentCallback(value)
    }, [value])
    
    
     
    // i want to see how the "onChangeProps" in the calendar node module becomes instantiated.
// I need to
// 1. print stuff in the node modules
// 2. look into the caller within the node module. 
// 3. Also other tools that are used for debugging node modules/tools that track data flow of code.
    return (
        <div id="calendar-div">
            <h2>
                Calendar
            </h2>
            {/* I need to figure out how this onChange={onChange} works. What exactly am I assinging here*/}
            {/*I need to figure out a way to track the code below all the way through the actual node module*/}

            { /* 1. need to figure out how test is assoicated with onChange.
             I need to see how the onChange is working with values*/}
            <Calendar onChange={onChange} value={value} />
            
            { /*
            1. look for a prop in calendar that occurs after selecting a date.
            2. look into modifiying the onChange set function implementation to 
            run a call back that updates the date in entries.
            3. use some js after the Calendar module, to call a callback to update the 
            entry display date.

            i need to ask: how can i call a function everytime value updates or changes
            how can i call a function every time state changes in react
            */}
            { /*
            what topics revolve around creating a modal
            what goes into creating open and close buttons in UIs
            how do open and close panels work
            how do open and close buttons function in js. BINGO!!
            */}
            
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