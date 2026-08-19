import scss from './Dashboard.module.scss'
import { AccountBalanceWallet, ArrowForward, CalendarMonth, EmojiEvents, Equalizer, Flag, LocalFireDepartment, ShowChart } from '@mui/icons-material'
import AreaChartComponent from '../../Charts/AreaChartComponent'
import PieChartComponent from '../../Charts/PieChartComponent';
import { useEffect, useRef, useState } from 'react';
import NXPCPrice from './Cards/CurrencyCards/NXPCPrice';
import NXPCtoVND from './Cards/CurrencyCards/NXPCtoVND';
import USDtoVND from './Cards/CurrencyCards/USDtoVND';
import dayjs from 'dayjs';
import { get, limitToLast, orderByKey, query, ref } from 'firebase/database';
import { db } from '../../../firebase/firebase';
import { formatCurrency2 } from '../../../utils/formatCurrency';
import DailyGoalChart from '../../Charts/DailyGoalChart';
import { useCurrencyStore } from '../../../utils/CurrencyStore';
import PieChartWithNeedle from '../../Charts/GaugeChart';
import { useNavigate } from 'react-router-dom';
import { SidebarData } from '../../Sidebar/SidebarData';
import { formatDate1 } from '../../../utils/formatDate';


const TODAY = dayjs().format("YYYY-MM-DD")
export const FIVE_MINUTES = 5 * 60 * 1000
export const DAY_OF_MONTH = 30



const Dashboard = ()=>
{

    const {
        USD_IN_VND,
        NXPC_IN_USD,
        NXPC_IN_VND,
        fetchCurrency
    } = useCurrencyStore()

    const [dailyGoal, setDailyGoal] = useState<number>(100000)

    const [dailyValue, setDailyValue] = useState({
        bossIncome: 0,
        marketIncome: 0,
        farmIncome: 0
    })

    const [monthlyIncome, setMonthlyIncome] = useState({
        bossIncome: 0,
        marketIncome: 0,
        farmIncome: 0
    })

    const [cnt, setCnt] = useState<number>(0)
    const totalMonthValue = monthlyIncome.bossIncome + monthlyIncome.farmIncome + monthlyIncome.marketIncome
    const percent = dailyGoal > 0 ? Number((totalMonthValue / (dailyGoal*DAY_OF_MONTH))*100).toFixed(2) : 0

    const [monthlyValue, setMonthlyValue] = useState<{ day: string; profit: number; }[]>([])
    const [weeklyValue, setWeeklyValue] = useState<number>(0)


    useEffect(()=>
    {
        const interval = setInterval(fetchCurrency, FIVE_MINUTES)
        return ()=> clearInterval(interval)
    }, [fetchCurrency])

    useEffect(()=>
    {
        const getWeeklyIncome = async ()=>
        {
            const lastSevenBossIncomeRef = query(
                ref(db, "boss_income"),
                orderByKey(),
                limitToLast(7)
            )
            const lastSevenMarketIncomeRef = query(
                ref(db, "market_income"),
                orderByKey(),
                limitToLast(7)
            )
            const lastSevenFarmIncomeRef = query(
                ref(db, "farm_income"),
                orderByKey(),
                limitToLast(7)
            )

            const bossIncomes: Record<string, {date: string, value: number}> = await get(lastSevenBossIncomeRef).then((snapshot)=>(snapshot.exists() ? snapshot.val() : {})).catch(err=>{console.error(err)})
            const marketIncomes: Record<string, {date: string, value: number}> = await get(lastSevenMarketIncomeRef).then((snapshot)=>(snapshot.exists() ? snapshot.val() : {})).catch(err=>{console.error(err)})
            const farmIncomes: Record<string, {date: string, value: number}> = await get(lastSevenFarmIncomeRef).then((snapshot)=>(snapshot.exists() ? snapshot.val() : {})).catch(err=>{console.error(err)})

            let totalWeek = 0
            Object.values(bossIncomes).forEach((dt) =>
            {
                totalWeek += dt.value
            })
            Object.values(marketIncomes).forEach((dt)=>
            {
                totalWeek += dt.value
            })
            Object.values(farmIncomes).forEach((dt)=>
            {
                totalWeek += dt.value
            })
            setWeeklyValue(totalWeek)

        }
        getWeeklyIncome()
    }, [])



    const [recordValue, setRecordValue] = useState({
        highestRecord: 0,
        highestDate: ""
    })

    useEffect(()=>
    {
        const getMonthlyValue = async ()=>
        {
            try
            {

                const monthlyBossIncomeRef = query(
                    ref(db, "boss_income"),
                    orderByKey(),
                    limitToLast(30)
                )
                const monthlyMarketIncomeRef = query(
                    ref(db, "market_income"),
                    orderByKey(),
                    limitToLast(30)
                )
                const monthlyFarmIncomeRef = query(
                    ref(db, "farm_income"),
                    orderByKey(),
                    limitToLast(30)
                )
                const bossIncomes: Record<string, {date: string, value: number}> = await get(monthlyBossIncomeRef).then((snapshot)=>(snapshot.exists() ? snapshot.val() : {})).catch(err=>{console.error(err)})
                const marketIncomes: Record<string, {date: string, value: number}> = await get(monthlyMarketIncomeRef).then((snapshot)=>(snapshot.exists() ? snapshot.val() : {})).catch(err=>{console.error(err)})
                const farmIncomes: Record<string, {date: string, value: number}> = await get(monthlyFarmIncomeRef).then((snapshot)=>(snapshot.exists() ? snapshot.val() : {})).catch(err=>{console.error(err)})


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

                let i = 0;
                const length = boss.length
                const value = []
                let max = 0
                let date = ""
                while(i < length)
                {
                    const day = boss[i].date
                    const profit = boss[i].value + market[i].value + farm[i].value
                    const obj: {day: string, profit: number} = {day: day, profit: profit}
                    value.push(obj)
                    if(max < profit)
                    {
                        max = profit
                        date = boss[i].date
                    }
                    i++;
                }

                setRecordValue({highestRecord: max, highestDate: date})

                setMonthlyValue(value)
                setCnt(length)

                let totalBoss = 0
                let totalMarket = 0
                let totalFarm = 0

                Object.values(bossIncomes).forEach((dt) =>
                {
                    totalBoss+=dt.value
                })
                Object.values(marketIncomes).forEach((dt)=>
                {
                    totalMarket+=dt.value
                })
                Object.values(farmIncomes).forEach((dt)=>
                {
                    totalFarm+=dt.value
                })

                setMonthlyIncome({
                    bossIncome: totalBoss,
                    marketIncome: totalMarket,
                    farmIncome: totalFarm
                })

            }catch(err){ console.error(err) }
        }
        getMonthlyValue()
    }, [])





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





    const pieData = [
        { name: "Boss Income", value: monthlyIncome.bossIncome },
        { name: "Farm Income", value: monthlyIncome.farmIncome },
        { name: "Marketplace", value: monthlyIncome.marketIncome },
    ];

    const barRef = useRef<HTMLDivElement>(null)
    const [length, setLength] = useState<number>(0)
    const performance = ((dailyValue.bossIncome + dailyValue.farmIncome + dailyValue.marketIncome) / dailyGoal) * 100


    useEffect(()=>
    {
        if(barRef.current)
        {
            const barLength = barRef.current.getBoundingClientRect().width
            const l = (performance) * barLength / 100
            setLength(l)
        }
    }, [performance])



    const navigate = useNavigate()



    return (
        <>
            <div className={scss.container1}>
                <div className={scss.box}>
                    <div className={scss.title}>
                        Today's Income
                        <AccountBalanceWallet/>
                    </div>
                    <div className={scss.dataContainer}>
                        <p className={scss.data} style={{color: "#858AE3"}}>
                            {formatCurrency2(dailyValue.bossIncome + dailyValue.farmIncome + dailyValue.marketIncome)}
                        </p>
                        <p className={scss.unit}>
                            Neso
                        </p>
                    </div>

                </div>
                <div className={scss.box}>
                    <div className={scss.title}>
                        Weekly's Income
                        <ShowChart/>
                    </div>
                    <div className={scss.dataContainer}>
                        <p className={scss.data} style={{color: "#858AE3"}}>
                            {formatCurrency2(weeklyValue)}
                        </p>
                        <p className={scss.unit}>
                            Neso
                        </p>
                    </div>
                </div>
                <div className={scss.box}>
                    <div className={scss.title}>
                        Monthly's Income
                        <CalendarMonth/>
                    </div>
                    <div className={scss.dataContainer}>
                        <p className={scss.data} style={{color: "#858AE3"}}>
                            {formatCurrency2(monthlyIncome.bossIncome + monthlyIncome.farmIncome + monthlyIncome.marketIncome)}
                        </p>
                        <p className={scss.unit}>
                            Neso
                        </p>
                    </div>
                </div>
            </div>


            <div className={scss.container2}>
                <NXPCPrice price={NXPC_IN_USD}/>
                <NXPCtoVND price={NXPC_IN_VND}/>
                <USDtoVND price={USD_IN_VND}/>
            </div>

            <div className={scss.container3}>
                <div className={scss.bento1}>
                    <header>
                        <h3><LocalFireDepartment style={{color: "#858AE3"}}/>Income Performance</h3>
                    </header>
                    <div className={scss.content}>
                        <div className={scss.chart}>
                            <PieChartWithNeedle maxValue={Math.max(totalMonthValue/cnt, (dailyValue.bossIncome + dailyValue.farmIncome + dailyValue.marketIncome)*1.1)} value={(dailyValue.bossIncome + dailyValue.farmIncome + dailyValue.marketIncome)}/>
                        </div>
                        <div className={scss.info}>
                            <p>{
                                    (((dailyValue.bossIncome + dailyValue.farmIncome + dailyValue.marketIncome)/(totalMonthValue/cnt))*100).toFixed(2)
                                }%</p>
                            <p>
                                {
                                    ((((dailyValue.bossIncome + dailyValue.farmIncome + dailyValue.marketIncome)/(totalMonthValue/cnt))*100)) < 100
                                    ? <span>Lower than average </span>: <span>Higher than average </span>
                                }
                                <span style={{color: "#fafafa"}}>{(Math.abs(((((dailyValue.bossIncome + dailyValue.farmIncome + dailyValue.marketIncome)/(totalMonthValue/cnt))*100)-100))).toFixed(2)}%</span>
                            </p>
                        </div>
                    </div>
                </div>
                <div className={scss.bento2}>
                    <header>
                        <h3><EmojiEvents style={{color: "#858AE3"}}/>All-time high record</h3>
                    </header>
                    <div className={scss.content}>
                        <div className={scss.part1}>
                            <p><span style={{color: "#BCE784", fontSize: "23px"}}>{formatCurrency2(recordValue.highestRecord)}</span> <span style={{color: "rgba(255,255,255,0.6)", fontSize:"13px"}}>neso</span></p>
                            <p style={{color: "rgba(255,255,255,0.6)", fontSize:"15px"}}>recorded on <span style={{color: "#858AE3"}}>{formatDate1(recordValue.highestDate)}</span></p>
                        </div>
                        <div className={scss.line}></div>
                        <div className={scss.part2}>
                            <p style={{color: "rgba(255,255,255,0.9)"}}>Highest daily income</p>
                            <p style={{color: "rgba(255,255,255,0.6)"}}>✦ <span style={{color: "#BCE784", fontSize: "23px"}}>{((recordValue.highestRecord/(totalMonthValue/cnt))*100).toFixed(2)}%</span> vs daily AVg</p>
                        </div>
                    </div>
                </div>
                <div className={scss.bento3}>
                    <header>
                        <h3><Equalizer style={{color: "#858AE3"}}/>daily average</h3>
                    </header>
                    <div className={scss.content}>
                        <p className={scss.data}>{formatCurrency2(totalMonthValue/cnt)} <span>neso / day</span></p>
                        <p className={scss.unit}>● from all recorded days</p>
                    </div>
                </div>
                <div className={scss.bento4}>
                    <header>
                        <h3><Flag style={{color: "#858AE3"}}/> Today's Goal</h3>
                        <button onClick={()=>
                            {
                                navigate(SidebarData[4].route)
                            }}><ArrowForward/></button>
                    </header>
                    <div className={scss.chart}>
                        <div className={scss.info}>
                            <p className={scss.percent}>{(performance >= 100)?"100":`${performance}`}%</p>
                            <p className={scss.label}>
                                {
                                    ((dailyValue.bossIncome + dailyValue.farmIncome + dailyValue.marketIncome) >= dailyGoal)
                                    ? <span style={{color: "#BCE784"}}>Completed!</span>
                                    : <span>{formatCurrency2(dailyGoal - (dailyValue.bossIncome + dailyValue.farmIncome + dailyValue.marketIncome))} neso left</span>
                                }
                            </p>
                        </div>
                        <div className={scss.barContainer} ref={barRef}>
                            <div className={scss.bar} style={{width:`${length}px`}}></div>
                            <div className={scss.barBackground}></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={scss.container4}>
                <div className={scss.bento1}>
                    <h3>Profit Overview</h3>
                    <AreaChartComponent data={monthlyValue}></AreaChartComponent>
                </div>
                <div className={scss.bento2}>
                    <h3>Monthly Goal</h3>
                    <DailyGoalChart percent={Number(percent)} size={250} color={(Number(percent)>=100)?"#BCE784":"#858AE3"} backgroundColor={"#7f7f7f2f"}></DailyGoalChart>
                    <p>Of <span style={{color: "#BCE784"}}>{formatCurrency2(dailyGoal * 30)}</span> neso target</p>
                </div>
                <div className={scss.bento3}>
                    <h3>Monthly Income Sources</h3>
                    <PieChartComponent data={pieData}></PieChartComponent>
                </div>
            </div>

        </>
    )
}

export default Dashboard
