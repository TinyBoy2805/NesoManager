import { Alarm } from '@mui/icons-material'
import { useEffect, useState } from 'react'



const TimeRemaining = ()=>
{

    const [time, setTime] = useState<string>("")

    useEffect(()=>
    {

        const formatTime = (time: number)=>
        {
            return time < 10 ? `0${time}` : time ;
        }

        const countdown = ()=>
        {
            const today = new Date();
            const tomorrow = new Date();
            tomorrow.setHours(24, 0, 0, 0)

            const totalSec = Math.floor((Number(tomorrow)-Number(today))/1000);
            const hours = Math.floor(totalSec/3600)%24;
            const minutes = Math.floor(totalSec/60)%60;
            const seconds = Math.floor(totalSec)%60;

            setTime(`${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`)
        }

        countdown()
        const interval = setInterval(countdown, 1000)

        return ()=> clearInterval(interval);


    }, [])


    return (
        <div style={{
            display: "flex",
            alignItems: 'center',
            justifyContent: 'center',
            gap: "8px",
            width: "100%",
            height: "100%"
        }}>
            <div style={{
                display: "flex",
                alignItems: 'center',
                gap: "4px"
            }}>
                <Alarm style={{color: "#858AE3"}}/>
                <h3 style={{color: "rgba(255,255,255,80%)"}}>Time Remaining</h3>
            </div>
            <p style={{color: "#858ae3", fontSize: "20px", textAlign: "center", minWidth: "100px", fontWeight: "bold"}}>{time}</p>
        </div>
    )
}

export default TimeRemaining
