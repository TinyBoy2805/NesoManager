
import { useState, useEffect } from 'react';
import scss from './Clock.module.scss';
import { AccessTime, CalendarMonth } from '@mui/icons-material';


function getCurrentDate(): string
{
    const date = new Date();
    const days = [
        "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
    ];
    const dayName = days[date.getDay()];
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${dayName} ${day}.${month}.${year}`;
}
function getCurrentTime(): string
{
    const date = new Date();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
}


const Clock = () =>
{
    const [time, setTime] = useState<string>("");
    const [date, setDate] = useState<string>("");



    useEffect(() =>
    {
        const getTime = ()=>
        {
            setTime(getCurrentTime())
            setDate(getCurrentDate())
        }

        getTime()

        const timer = setInterval(getTime, 1000);

        return () => clearInterval(timer);
    }, []);



    return (
        <div className={scss.clockContainer}>
            <div className={scss.time}>
                <AccessTime/>
                <p>{time}</p>
            </div>
            <div className={scss.date}>
                <CalendarMonth/>
                <p>{date}</p>
            </div>
        </div>
    );
};


export default Clock;
