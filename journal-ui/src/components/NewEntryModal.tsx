
type NewEntryModalProps = {
    isOpen: boolean;
    onClose: () => void;
}
function NewEntryModal(props: NewEntryModalProps) {
    if (props.isOpen != true) {
        return null;
    }

    return (
        <div id="modal-body">
            <button onClick={props.onClose} >close</button>
            <input type="text" placeholder="Title" value={'H1'}  />
        </div>
    );
}

export default NewEntryModal;