import Calendar from '../../components/CalendarSection';
import EntryDisplay from '../../components/EntryDisplay';
import './JournalPage.css'

function JournalPage() {
    return (
        <div id="journal-page-body">
            <Calendar/>
            <EntryDisplay/>
        </div>
    );
}

export default JournalPage;