import { useState } from "react";
import SideMenu from "../../components/SideMenu";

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
            <SideMenu isOpen={ open }/>
        </>
        
    );
}

export default EntryPage;