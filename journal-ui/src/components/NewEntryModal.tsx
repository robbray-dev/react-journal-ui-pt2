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
                <h3 className='newEntryH3'>New Entry</h3>
                <input className="title-area" type="text" placeholder='Title' />
                <textarea className="bigger-text-area" placeholder='What did you do?' />
                <textarea className="bigger-text-area" placeholder='What did you learn?' />
                <div id="flex-one">
                    <button className="modal-buttons" onClick={props.onClose}>Cancel</button>
                    <button className="modal-buttons">Save</button>
                </div>
                
            </div>
        </div>
    );
}

export default NewEntryModal;