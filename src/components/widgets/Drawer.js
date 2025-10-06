import React from 'react';
import Drawer from 'rc-drawer';
import 'rc-drawer/assets/index.css';


const DrawerCompo = ({ width = "50%", height = "50%", open = true, placement = "top", onClose = () => { }, children }) => {


    return (
        <React.Fragment>
            <Drawer

                // string => 
                className

                // { mask?: string; content?: string; wrapper?: string; } => 
                classNames

                // { mask?: CSSProperties; content?: CSSProperties; wrapper?: CSSProperties; } => 
                styles={{ mask: { backgroundColor: 'rgba(0, 0, 0, 0.5)' }, wrapper: { transition: 'transform 5s ease 3s' } }}

                // string | number => 
                width={width}

                // string | number => drawer content wrapper height, drawer level transition height
                height={height}

                // boolean => open or close menu
                open={open}

                // string => left top right bottom
                placement={placement}

                // string => level animation duration
                duration=".3s"

                // boolean => mask is show
                showMask={true}

                // boolean => Clicking on the mask (area outside the Drawer) to close the Drawer or not.
                maskClosable={true}

                // CSSProperties => mask style
                maskStyle={{}}

                // func => close click function
                onClose={onClose}

                // boolean => Whether support press esc to close
                keyboard={true}
            >
                <div className='p-3'>
                    {children}
                </div>
            </Drawer>
        </React.Fragment>
    );
}

export default DrawerCompo;
