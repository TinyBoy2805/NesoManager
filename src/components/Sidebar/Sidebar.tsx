import { useState } from 'react';
import scss from './Sidebar.module.scss'
import { SidebarData } from './SidebarData';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowCircleRight, I3Dcube } from 'iconsax-reactjs';


const Sidebar = () => {

    const navigate = useNavigate()
    const location = useLocation()
    const [isClose, setIsClose] = useState<boolean>(false)


    const moveToPage = (page: string): void =>
    {
        if(page === '') return;
        navigate(page)
    }

    const toggleClose = ():void=>
    {
        setIsClose(prev => !prev)
    }

    return (
        <div className={`${scss.sidebar} ${isClose ? scss.close : ''}`}>
            <header>
                <h1>
                    <I3Dcube/>
                    {isClose?'':'PTools'}
                    <span onClick={()=>{toggleClose()}}><ArrowCircleRight/></span>
                </h1>

            </header>
            <ul className={scss.sidebarList}>
                {
                    SidebarData.map((value, key)=>
                    {
                        const isActive = location.pathname === value.route
                        return(
                            <li key={key} title={value.title} className={`${scss.row} ${isActive ? scss.active: ''}`}
                            onClick={()=>{moveToPage(value.route)}}>
                                <value.icon className={scss.icon}/>
                                <div className={scss.title}>{value.title}</div>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    );
}

export default Sidebar;
