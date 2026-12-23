import { useState } from 'react';
import './EntryDisplay.css'
import NewEntryModal from './NewEntryModal';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

type calendarDate = {
    calendarSectionDate: Value;
}



function EntryDisplay(datePropFromJournal: calendarDate ) {
    const [open, setOpen] = useState(false);

    function handleOpen() {
        setOpen(true);
    }

    function handleClose() {
        setOpen(false);
    }
    return (
        <div id="entry-box">
            <h2>
                Entries
            </h2>
            <p>Selected Date: { datePropFromJournal.calendarSectionDate?.toString() }</p>
            <div>
                <span>No entries for this day.</span>
            </div>
            
            <button onClick={ handleOpen }>
                Add Entry
            </button>

            {/* 
            pop up modal when clicking on the add entry button.
            1. make the pop up component
            2. when click the button, have the pop up appear.
            3. when the close button is pressed, close the modal.

            try having a state for open or closed for the new entry modal in this component
            then if open is true render new entry modal. - uses state and conditonal rendering

        


            */}
            <NewEntryModal isOpen={ open } onClose={ handleClose }/>
        </div>
    );

}
export default EntryDisplay;