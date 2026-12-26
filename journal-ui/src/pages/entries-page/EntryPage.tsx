import { useState } from "react";
import SideMenu from "../../components/SideMenu";
import './EntryPage.css';

function EntryPage() {

    const [open, setOpen] = useState(false);
    
        function handleClick() {
            if (open == true) {
                setOpen(false);
            } else {
                setOpen(true);
            }
        }
    
    return (
        <>
            <div id="menu-placeholder">
                <div id="menu-flex">
                    <button id="menuIcon" onClick={handleClick}> M </button>
                </div>        
            </div>
            <div id="entry-page-body">
                <h3 className="entrypage-h3"> Entries</h3>
                <div id="group-buttons">
                    <button id="today">Today</button>
                    <button id="weekly">Weekly</button>
                    <button id="range">Range</button>
                </div>
            </div>
            <SideMenu isOpen={ open }/>
        </>
        
    );
}

export default EntryPage;