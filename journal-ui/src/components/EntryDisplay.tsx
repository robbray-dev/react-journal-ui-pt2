import './EntryDisplay.css'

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
        </div>
    );

}
export default EntryDisplay;