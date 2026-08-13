
import { useState, useEffect } from 'react';
import scss from './Clock.module.scss';
import { AccessTime, CalendarMonth } from '@mui/icons-material';
import dayjs from 'dayjs';
import { formatDate1 } from '../../utils/formatDate';

const TODAY = dayjs().format("YYYY-MM-DD")

function getCurrentDate(): string
{
    const date = new Date();
    const days = [
        "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
    ];
    const dayName = days[date.getDay()];
    return `${dayName}, ${formatDate1(TODAY)}`;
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
