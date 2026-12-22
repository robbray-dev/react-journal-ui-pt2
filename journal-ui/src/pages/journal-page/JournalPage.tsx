import { useState } from 'react';
import CalendarSection from '../../components/CalendarSection';
import EntryDisplay from '../../components/EntryDisplay';
import './JournalPage.css'

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];


function JournalPage() {
    const [calDate, setCalDate] = useState<Value>(new Date());

    const updateDateCallback = (newDate: Value) => {
        setCalDate(newDate);
     };
    
    return (
        <div id="journal-page-body">
            <CalendarSection parentCallback={updateDateCallback} />
            <EntryDisplay />
            <span>{ calDate?.toString() }</span>
        </div>
    );
}

export default JournalPage;