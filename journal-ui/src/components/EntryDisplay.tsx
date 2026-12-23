import './EntryDisplay.css'
import NewEntryModal from './NewEntryModal';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

type calendarDate = {
    calendarSectionDate: Value;
}

function EntryDisplay(datePropFromJournal: calendarDate) {
    return (
        <div id="entry-box">
            <h2>
                Entries
            </h2>
            <p>Selected Date: { datePropFromJournal.calendarSectionDate?.toString() }</p>
            <div>
                <span>No entries for this day.</span>
            </div>
            
            <button>
                Add Entry
            </button>

            {/* 
            pop up modal when clicking on the add entry button.
            1. make the pop up component
            2. when click the button, have the pop up appear.
            3. when the close button is pressed, close the modal.
            */}
            <NewEntryModal/>
        </div>
    );

}
export default EntryDisplay;