import './NewEntryModal.css'
type NewEntryModalProps = {
    isOpen: boolean;
    onClose: () => void;
}
function NewEntryModal(props: NewEntryModalProps) {
    if (props.isOpen != true) {
        return null;
    }

    /* the overlay
    div that covers the entire view port
    the div has some background color of light grey
    a z index involved.
    */
    return (
        <div id="overlay">
            <div id="modal-body">
                <h3>New Entry</h3>
                <input type="text" placeholder='Title' />
                <input type="text" placeholder='What did you do?' />
                <input type="text" placeholder='What did you learn?' />
                <div id="flex-one">
                    <button>Cancel</button>
                    <button>Save</button>
                </div>
                
            </div>
        </div>
    );
}

export default NewEntryModal;