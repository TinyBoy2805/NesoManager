import scss from './Header.module.scss';
import { getGreeting } from '../../utils/getGreeting';
import WeatherComponent from '../Weather/WeatherComponent';
import Clock from '../Clock/Clock';
import { useEffect, useState } from 'react';
const myName = "TinyBoy"

const Header = ()=>
{
    const [greeting, setGreeting] = useState({
        text: "",
        icon: ""
    })

    useEffect(()=>
    {
        const getData = ()=>
        {
            const [text, icon] = getGreeting()

            setGreeting({
                text,
                icon
            })
        }

        getData()

        const interval = setInterval(getData, 60 * 60 * 1000)

        return ()=> clearInterval(interval)

    }, [])


    return (
        <header className={scss.header}>
            <div className={scss.content}>
                <div className={scss.greeting}>
                    <h2>
                        {greeting.text}! <span style={{color: "#2DE1C2"}}>{myName}</span>
                    </h2>
                    <div className={scss.img}>
                        <img src={greeting.icon} alt="Rain" />
                    </div>
                </div>
                <p>Welcome back! Here's your PTools.</p>
            </div>
            <div className={scss.side}>
                <WeatherComponent/>
                <Clock/>
            </div>
        </header>
    )
}

export default Header
