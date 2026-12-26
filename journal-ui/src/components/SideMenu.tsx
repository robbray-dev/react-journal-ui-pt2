import './SideMenu.css'

type propsForSideMenu = {

    isOpen: boolean;
}

function SideMenu( props: propsForSideMenu) {
    if (props.isOpen != true) {
        return null;
    }
    return (
        <div id="side-menu-overlay">
            {
                /*
            should i put the menu icon in the sidebar or journal(current)
                i. in the sidebar, moving state to the side bar, then using z index on 
                everything to see still see the page.
                ii. in the journal, keep state as is, but align the icon with the menu opened.(prefered)

            */
            }
            <div id="sidebar">
                <div id="inner-flex-for-sidebar">
                    <h3 className='side-menu'>Journal</h3>
                    <h3 className='side-menu'>Entries</h3>
                </div>
            </div>
            
        </div>
       
    );
}

export default SideMenu;