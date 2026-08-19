import { Equalizer, Flag, History, Storage, TrackChanges } from '@mui/icons-material'
import scss from './Goal.module.scss'
import IncomeChart from '../../Charts/IncomeChart'
import TimeRemaining from '../../TimeRemaining/TimeRemaining'
import { useEffect, useState } from 'react'
import { formatCurrency2 } from '../../../utils/formatCurrency'
import { get, ref } from 'firebase/database'
import { db } from '../../../firebase/firebase'
import dayjs from 'dayjs'
import DailyGoalChart from '../../Charts/DailyGoalChart'
import KPICard from './KPICard'
import { useGoalStore } from '../../../utils/GoalStore'



export type KPICardType = {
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


const TODAY = dayjs().format("YYYY-MM-DD")
const Goal = ()=>
{

    const { DAILY_GOAL } = useGoalStore()
    const [dailyValue, setDailyValue] = useState({
        bossIncome: 0,
        marketIncome: 0,
        farmIncome: 0
    })


    const totalValue = dailyValue.bossIncome + dailyValue.marketIncome + dailyValue.farmIncome
    const percent = DAILY_GOAL > 0 ? Number((totalValue / DAILY_GOAL)*100).toFixed(2) : 0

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
        const getDailyValue = async ()=>
        {
            try
            {

                const [bossSnap, marketSnap, farmSnap] = await Promise.allSettled([
                    get(ref(db, `boss_income/${TODAY}`)).then((snapshot)=>(snapshot.exists() ? snapshot.val().value : 0)).catch(err=>console.log(err)),
                    get(ref(db, `market_income/${TODAY}`)).then((snapshot)=>(snapshot.exists() ? snapshot.val().value : 0)).catch(err=>console.log(err)),
                    get(ref(db, `farm_income/${TODAY}`)).then((snapshot)=>(snapshot.exists() ? snapshot.val().value : 0)).catch(err=>console.log(err))
                ])

                setDailyValue({
                    bossIncome: bossSnap.status === 'fulfilled' ? bossSnap.value : 0,
                    marketIncome:  marketSnap.status === 'fulfilled' ? marketSnap.value : 0,
                    farmIncome:  farmSnap.status === 'fulfilled' ? farmSnap.value : 0,
                })

            }catch(err)
            {
                console.log(err)
            }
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
                </header>
                <div className={scss.content}>
                    <div className={scss.box}>
                        <h4>DAILY TARGET</h4>
                        <div className={scss.data}>
                            <p className={scss.value} style={{color: "#858AE3"}}>{formatCurrency2(DAILY_GOAL)}</p>
                            <p className={scss.unit}>neso</p>
                        </div>
                    </div>
                    <div className={scss.box}>
                        <h4>MONTHLY FORECAST</h4>
                        <div className={scss.data}>
                            <p className={scss.value} style={{color: "#BCE784"}}>{formatCurrency2(DAILY_GOAL*30)}</p>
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
                        (Number(percent) >= 100) ? <p style={{color: "#BCE784", fontWeight: "bold", fontSize: "25px"}}>Goal Reached!</p> : <p><span style={{fontWeight: "bold", color: "#D1495B"}}>{formatCurrency2(DAILY_GOAL - totalValue)}</span> Neso Remaining</p>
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
                                    return <KPICard key={dt.date} dailyGoal={DAILY_GOAL} reached={(dt.bossIncome+dt.farmIncome+dt.marketIncome)>=(DAILY_GOAL)} date={dt.date} unit={"neso"} value={{boss: dt.bossIncome, market: dt.marketIncome, farming: dt.farmIncome}}/>
                                })
                            }
                        </ul>
                    </div>

            </div>
        </div>
    )
}

export default Goal
