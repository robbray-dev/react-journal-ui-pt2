import { useState } from 'react';
import CalendarSection from '../../components/CalendarSection';
import EntryDisplay from '../../components/EntryDisplay';
import './JournalPage.css'

import SideMenu from '../../components/SideMenu';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];


function JournalPage() {
    const [calDate, setCalDate] = useState<Value>(new Date());

    const [open, setOpen] = useState(false);

    function handleClick() {
        if (open == true) {
            setOpen(false);
        } else {
            setOpen(true);
        }
    }

    const updateDateCallback = (newDate: Value) => {
        setCalDate(newDate);
     };
    
    return (
        <>
        <div id="menu-placeholder">
            <div id="menu-flex">
                <button id="menuIcon" onClick={handleClick}> M </button>
            </div>        
        </div>
        <div id="journal-page-body">
            <CalendarSection parentCallback={updateDateCallback} />
            <EntryDisplay calendarSectionDate={calDate} />
            <SideMenu isOpen={ open }/>
            </div>
        </>
    );
}

export default JournalPage;