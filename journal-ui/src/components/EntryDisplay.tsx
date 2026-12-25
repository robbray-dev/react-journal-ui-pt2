import { useState } from 'react';
import './EntryDisplay.css'
import NewEntryModal from './NewEntryModal';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

type calendarDate = {
    calendarSectionDate: Value;
}


function parseDate(dateString: string | undefined) {
    if (dateString) {
      
        const d = new Date(dateString);

        const dataFormated = d.toDateString();
        return dataFormated;
    }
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
            <p>Selected Date: {parseDate(datePropFromJournal.calendarSectionDate?.toString())}</p>
            <span>
               Hello
            </span>
            <div>
                <span>No entries for this day.</span>
            </div>
            
            <button onClick={ handleOpen }>
                Add Entry
            </button>

            {/* 
           I need to figure out how to parse the date and only display the Day Month Year.
           1. use a built in method out the box.
           2. figure make my own.
                i. striping the date string at every space. 
                and at the last index before time appears use that string.

        


            */}
            <NewEntryModal isOpen={ open } onClose={ handleClose }/>
        </div>
    );

}
export default EntryDisplay;