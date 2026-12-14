import './CalendarSection.css'
import Calendar from 'react-calendar';
import { useState } from 'react';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

export type exProps = {
    dDay: Date;

    dNumber: number;
}

// TODO: figure out the property and : mess in the typescript playground. figure out why this would be useful and confirm whats going on

function CalendarSection() {
    // it may be that the onChange prop carries the functionality and not test,
    //  test is passed to the onChange prop/function to update the state variable, value.
    
    // knowing everything is what abstraction solves. Love abstraction(sometimes)
    const [value, test] = useState<Value>(new Date());
    
    // i want to see how the "onChangeProps" in the calendar node module becomes instantiated.
  /*
    const exObject: exProps = {
        dDay: dDayProps,
        dNumber: dNumberProps
    };
    */
    /*
    const exObject: React.ForwardRefExoticComponent<exProps & React.RefAttributes<unknown>> =
        forwardRef(function exObject(props, ref) {
            const {
                dDay: dDayProps,
                dNumber: dNumberProps,
          } = props
        });
        
      */ 
    
    /*
    
const Calendar: React.ForwardRefExoticComponent<CalendarProps & React.RefAttributes<unknown>> =
  forwardRef(function Calendar(props, ref) {
    const {
      activeStartDate: activeStartDateProps,
      allowPartialRange,
      calendarType,
      className,
      'data-testid': dataTestId,
      defaultActiveStartDate,
      defaultValue,
      defaultView,
      formatDay,
      formatLongDate,
      formatMonth,
      formatMonthYear,
      formatShortWeekday,
      formatWeekday,
      formatYear,
      goToRangeStartOnSelect = true,
      inputRef,
      locale,
      maxDate = defaultMaxDate,
      maxDetail = 'month',
      minDate = defaultMinDate,
      minDetail = 'century',
      navigationAriaLabel,
      navigationAriaLive,
      navigationLabel,
      next2AriaLabel,
      next2Label,
      nextAriaLabel,
      nextLabel,
      onActiveStartDateChange,
      onChange: onChangeProps,
      onClickDay,
      onClickDecade,
      onClickMonth,
      onClickWeekNumber,
      onClickYear,
      onDrillDown,
      onDrillUp,
      onViewChange,
      prev2AriaLabel,
      prev2Label,
      prevAriaLabel,
      prevLabel,
      returnValue = 'start',
      selectRange,
      showDoubleView,
      showFixedNumberOfWeeks,
      showNavigation = true,
      showNeighboringCentury,
      showNeighboringDecade,
      showNeighboringMonth = true,
      showWeekNumbers,
      tileClassName,
      tileContent,
      tileDisabled,
      value: valueProps,
      view: viewProps,
    } = props;
    */

    return (
        <div id="calendar-div">
            <h2>
                Calendar
            </h2>
            {/* I need to figure out how this onChange={onChange} works. What exactly am I assinging here*/}
            {/*I need to figure out a way to track the code below all the way through the actual node module*/}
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