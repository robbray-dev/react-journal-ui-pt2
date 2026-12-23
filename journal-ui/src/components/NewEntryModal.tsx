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
                <button onClick={props.onClose} >close</button>
                <input type="text" placeholder="Title" />
            </div>
        </div>
    );
}

export default NewEntryModal;