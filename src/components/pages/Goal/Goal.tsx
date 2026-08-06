import { CalendarMonth, Cancel, CheckCircle, Edit, Equalizer, Flag, History, Storage, TrackChanges } from '@mui/icons-material'
import scss from './Goal.module.scss'
import IncomeChart from '../../Charts/IncomeChart'
import DailyGoalChart from '../../Charts/DailyGoalChart'
import TimeRemaining from '../../TimeRemaining/TimeRemaining'
import { useEffect, useState } from 'react'
import { formatCurrency2 } from '../../../utils/formatCurrency'
import { get, ref, update } from 'firebase/database'
import { db } from '../../../firebase/firebase'
import dayjs from 'dayjs'



type KPICardType = {
    date: string,
    value: {
        boss: number,
        market: number,
        farming: number
    },
    reached: boolean,
    unit: string,
    dailyGoal: number
}




const MiniIncomeAnalysis = (props: KPICardType)=>
{


    return (
        <div className={`${scss.miniIncomeCard} ${props.reached ? scss.reached : ""}`}>
            <header>
                <CalendarMonth style={{color: "#858AE3"}}/>
                <p style={{color: "rgba(255,255,255)"}}>{props.date}</p>
            </header>
            <div className={scss.income}>
                <div>
                    <p style={{color: "rgba(255,255,255, 80%)"}}>Boss</p>
                    <p  style={{color: "#858AE3"}}>{formatCurrency2(props.value.boss)} <span style={{fontSize: '11px', color: "rgba(255,255,255, 65%)"}}>{props.unit}</span></p>
                </div>
                <div>
                    <p style={{color: "rgba(255,255,255, 80%)"}}>Marketplace</p>
                    <p  style={{color: "#BCE784"}}>{formatCurrency2(props.value.market)} <span style={{fontSize: '11px', color: "rgba(255,255,255, 65%)"}}>{props.unit}</span></p>
                </div>
                <div>
                    <p style={{color: "rgba(255,255,255, 80%)"}}>Farming</p>
                    <p  style={{color: "#2DE1C2"}}>{formatCurrency2(props.value.farming)} <span style={{fontSize: '11px', color: "rgba(255,255,255, 65%)"}}>{props.unit}</span></p>
                </div>
            </div>
            <div className={`${scss.status} ${props.reached ? scss.reached : ""}`}>
                {
                    props.reached ?
                    <>
                        <CheckCircle/>
                        Goal reached
                    </>:
                    <>
                        <Cancel/>
                        Missing {formatCurrency2(props.dailyGoal - (props.value.boss + props.value.farming + props.value.market))} {props.unit}
                    </>
                }
            </div>

        </div>
    )
}


const KPICard = (props: KPICardType)=>
{

    const color = props.reached ? "#BCE784" : "#D1495B"
    const [hover, setHover] = useState<boolean>(false)

    return (
        <li className={props.reached ? scss.reached : ""}

            onMouseEnter={()=>{setHover(true)}}
            onMouseLeave={()=>{setHover(false)}}

        >
            {
                hover ? <MiniIncomeAnalysis dailyGoal={props.dailyGoal} date={props.date} reached={props.reached} unit={props.unit} value={props.value}/> : ""
            }
            <div className={scss.left}>
                <p className={scss.date}>{props.date}</p>
                <p className={scss.value} style={{color: color}}>{formatCurrency2(props.value.boss + props.value.farming + props.value.market)} <span>{props.unit}</span></p>
            </div>
            <div className={scss.right} style={{color: color}}>
                {
                    props.reached ? <CheckCircle/> : <Cancel/>
                }
            </div>
        </li>
    )
}

const TODAY = dayjs().format("YYYY-MM-DD")
const Goal = ()=>
{

    const [edit, setEdit] = useState<boolean>(false)
    const [dailyGoal, setDailyGoal] = useState<number>(100000)

    const [dailyValue, setDailyValue] = useState({
        bossIncome: 0,
        marketIncome: 0,
        farmIncome: 0
    })

    const [dailyGoalInput, setDailyGoalInput] = useState<string>()

    const totalValue = dailyValue.bossIncome + dailyValue.marketIncome + dailyValue.farmIncome
    const percent = dailyGoal > 0 ? Number((totalValue / dailyGoal)*100).toFixed(2) : 0

    const data: {name: string, value: number}[] = [
        {
            name: "Boss",
            value: totalValue === 0 ? 0 : (dailyValue.bossIncome / totalValue) * 100,
        },
        {
            name: "Market",
            value: totalValue === 0 ? 0 : (dailyValue.marketIncome / totalValue) * 100,
        },
        {
            name: "Farm",
            value: totalValue === 0 ? 0 : (dailyValue.farmIncome / totalValue) * 100,
        },
    ];

    const [kpiData, setKpiData] = useState<{
                    date: string,
                    bossIncome: number,
                    marketIncome: number,
                    farmIncome: number
                }[]>([])

    useEffect(()=>
    {

        const getDailyGoal = async ()=>
        {
            try
            {
                const data = await get(ref(db, "daily_goal")).then(snapshot => snapshot.exists() ? snapshot.val() : 0).catch(err=>console.log(err))
                setDailyGoal(data)
            }catch(err) {console.log(err)}
        }

        getDailyGoal()

    }, [])


    useEffect(()=>
    {
        const getDailyValue = async ()=>
        {
            const bossValue = await get(ref(db, `boss_income/${TODAY}`)).then((snapshot)=>(snapshot.exists() ? snapshot.val().value : 0)).catch(err=>console.log(err))
            const marketValue = await get(ref(db, `market_income/${TODAY}`)).then((snapshot)=>(snapshot.exists() ? snapshot.val().value : 0)).catch(err=>console.log(err))
            const farmValue = await get(ref(db, `farm_income/${TODAY}`)).then((snapshot)=>(snapshot.exists() ? snapshot.val().value : 0)).catch(err=>console.log(err))

            setDailyValue({
                bossIncome: bossValue,
                marketIncome: marketValue,
                farmIncome: farmValue
            })

        }
        getDailyValue()

    }, [])

    useEffect(()=>
    {
        const getMonthlyValue = async ()=>
        {
            try
            {

                const bossIncomes: Record<string, {date: string, value: number}> = await get(ref(db, "boss_income")).then((snapshot)=>(snapshot.exists() ? snapshot.val() : [])).catch(err=>{console.error(err)})
                const marketIncomes: Record<string, {date: string, value: number}> = await get(ref(db, "market_income")).then((snapshot)=>(snapshot.exists() ? snapshot.val() : [])).catch(err=>{console.error(err)})
                const farmIncomes: Record<string, {date: string, value: number}> = await get(ref(db, "farm_income")).then((snapshot)=>(snapshot.exists() ? snapshot.val() : [])).catch(err=>{console.error(err)})


                const boss: {date: string, value: number}[] = []
                const market: {date: string, value: number}[] = []
                const farm: {date: string, value: number}[] = []

                Object.values(bossIncomes).forEach((dt) =>
                {
                    const obj: {date: string, value: number} = {date: dt.date, value: dt.value}
                    boss.push(obj)
                })
                Object.values(marketIncomes).forEach((dt)=>
                {
                    const obj: {date: string, value: number} = {date: dt.date, value: dt.value}
                    market.push(obj)
                })
                Object.values(farmIncomes).forEach((dt)=>
                {
                    const obj: {date: string, value: number} = {date: dt.date, value: dt.value}
                    farm.push(obj)
                })

                const data: {
                    date: string,
                    bossIncome: number,
                    marketIncome: number,
                    farmIncome: number
                }[] = []

                let i = 0;
                while(i< boss.length)
                {
                    const obj: {date: string, bossIncome: number, marketIncome: number, farmIncome: number}
                    = {
                        date: boss[i].date, bossIncome: boss[i].value, farmIncome: farm[i].value, marketIncome: market[i].value
                    }
                    data.push(obj)
                    i++;
                }
                setKpiData(data)

            }catch(err){ console.error(err) }
        }
        getMonthlyValue()
    }, [])

    return (
        <div className={scss.goalContainer}>
            <div className={scss.wg1}>
                <header>
                    <h3>
                        <TrackChanges style={{color: "#858AE3"}}/>
                        GOALS
                    </h3>
                    <button onClick={async ()=>
                        {
                            if(edit)
                            {
                                try
                                {
                                    await update(ref(db),{
                                        daily_goal: Number(dailyGoalInput)
                                    })
                                    setDailyGoal(Number(dailyGoalInput))
                                }catch(err)
                                {
                                    setEdit(prev => !prev)
                                    return;
                                }
                            }
                            setEdit(prev => !prev)

                        }} style={{color: edit ? "#fafafa" : "rgba(255,255,255,0.5)"}}><Edit/></button>
                </header>
                <div className={scss.content}>
                    <div className={scss.box}>
                        <h4>DAILY TARGET</h4>
                        <div className={scss.data}>
                            <p className={scss.value} style={{color: "#858AE3"}}><input disabled={!edit} type='text' value={edit ? dailyGoalInput : formatCurrency2(dailyGoal)} onChange={(e)=>
                                {
                                    const raw = e.target.value.replace(/,/g, "")
                                    if(/^\d*\.?\d*$/.test(raw)) setDailyGoalInput(raw);
                                }}/></p>
                            <p className={scss.unit}>neso</p>
                        </div>
                    </div>
                    <div className={scss.box}>
                        <h4>MONTHLY FORECAST</h4>
                        <div className={scss.data}>
                            <p className={scss.value} style={{color: "#BCE784"}}>{formatCurrency2(dailyGoal*30)}</p>
                            <p className={scss.unit}>neso</p>
                        </div>
                    </div>

                </div>
            </div>
            <div className={scss.wg2}>
                <header>
                    <Storage style={{color: "#858AE3"}}/>
                    <div className={scss.title}>
                        <h3>Today's earnings</h3>
                        <p>reset at 00:00 UTC</p>
                    </div>
                </header>

                <div className={scss.content}>
                    <div className={scss.row}>
                        <h4>Boss Income</h4>
                        <div className={scss.data}>
                            <p className={scss.value} style={{color: "#858AE3"}}>{formatCurrency2(dailyValue.bossIncome)}</p>
                            <p className={scss.unit}>neso</p>
                        </div>
                    </div>
                    <div className={scss.row}>
                        <h4>Marketplace</h4>
                        <div className={scss.data}>
                            <p className={scss.value} style={{color: "#BCE784"}}>{formatCurrency2(dailyValue.marketIncome)}</p>
                            <p className={scss.unit}>neso</p>
                        </div>
                    </div>
                    <div className={scss.row}>
                        <h4>Farming</h4>
                        <div className={scss.data}>
                            <p className={scss.value} style={{color: "#2DE1C2"}}>{formatCurrency2(dailyValue.farmIncome)}</p>
                            <p className={scss.unit}>neso</p>
                        </div>
                    </div>
                </div>

            </div>
            <div className={scss.wg3}>
                <header>
                    <h3>
                        <Equalizer style={{color: "#858AE3"}}/>
                        Contribution Analysis
                    </h3>
                </header>
                <IncomeChart data={data}/>
            </div>
            <div className={scss.wg4}>
                <h3><Flag style={{color: "#858AE3"}}/>Today's goal</h3>
                <DailyGoalChart percent={Number(percent)} size={300} color={(Number(percent)>=100)?"#BCE784":"#858AE3"} backgroundColor={"#7f7f7f2f"}/>
                <div className={scss.remain}>
                    {
                        (Number(percent) >= 100) ? <p style={{color: "#BCE784", fontWeight: "bold", fontSize: "25px"}}>Goal Reached!</p> : <p><span style={{fontWeight: "bold", color: "#D1495B"}}>{formatCurrency2(dailyGoal - totalValue)}</span> Neso Remaining</p>
                    }
                </div>
            </div>
            <div className={scss.wg5}>
                <TimeRemaining/>
            </div>
            <div className={scss.wg6}>

                    <header>
                        <h3>
                            <History style={{color: "#858AE3"}}/>
                            KPI History
                        </h3>
                    </header>

                    <div className={scss.container}>
                        <ul>
                            {
                                kpiData.map((dt)=>
                                {
                                    return <KPICard key={dt.date} dailyGoal={dailyGoal} reached={(dt.bossIncome+dt.farmIncome+dt.marketIncome)>=(dailyGoal)} date={dt.date} unit={"neso"} value={{boss: dt.bossIncome, market: dt.marketIncome, farming: dt.farmIncome}}/>
                                })
                            }
                        </ul>
                    </div>

            </div>
        </div>
    )
}

export default Goal
