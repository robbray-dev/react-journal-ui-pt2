import './EntryDisplay.css'
function EntryDisplay() {
    return (
        <div id="entry-box">
            <h2>
                Entries
            </h2>
            <p>Selected Date: Wed Dec 02</p>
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