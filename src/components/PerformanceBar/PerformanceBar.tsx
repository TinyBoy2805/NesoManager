import { useEffect, useRef, useState } from 'react'
import scss from './PerformanceBar.module.scss'


type PerformanceBarType = {
    value: number,
    hightestValue: number,
}


const getColorByPerformance = (performance: number): string =>
{
    if (performance >= 85) return '#5cff7f';
    if (performance >= 70) return '#A8D94A';
    if (performance >= 55) return '#F4D35E';
    if (performance >= 40) return '#FF9F43';
    if (performance >= 20) return '#ff4530';

    return '#ff050d';
};


const PerformanceBar = (props: PerformanceBarType)=>
{

    const barRef = useRef<HTMLDivElement>(null)
    const [length, setLength] = useState<number>(0)
    const performance = (props.value / props.hightestValue) * 100

    useEffect(()=>
    {
        if(barRef.current)
        {
            const barLength = barRef.current.getBoundingClientRect().width
            const l = (performance) * barLength / 100
            setLength(l)
        }
    }, [performance])

    return(
        <div className={scss.barContainer}  ref={barRef}>
            <div className={scss.bar} style={{width:`${length}px`, backgroundColor: getColorByPerformance(performance)}}></div>
            <div className={scss.barBackground} style={{backgroundColor: `color-mix(in srgb, ${getColorByPerformance(performance)} 10%, transparent)`}}></div>
        </div>
    )
}

export default PerformanceBar
