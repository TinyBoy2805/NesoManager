import scss from './Dashboard.module.scss'
import { AccountBalanceWallet, CalendarMonth, ShowChart } from '@mui/icons-material'
import AreaChartComponent from '../../Charts/AreaChartComponent'
import PieChartComponent from '../../Charts/PieChartComponent';
import { useEffect, useState } from 'react';
import NXPCPrice from './Cards/CurrencyCards/NXPCPrice';
import NXPCtoVND from './Cards/CurrencyCards/NXPCtoVND';
import USDtoVND from './Cards/CurrencyCards/USDtoVND';
import { getNXPCPrice } from '../../../utils/CoinGecko';
import { getUSDInVND } from '../../../utils/USDRate';
import dayjs from 'dayjs';
import { get, limitToLast, orderByKey, query, ref } from 'firebase/database';
import { db } from '../../../firebase/firebase';
import { formatCurrency2 } from '../../../utils/formatCurrency';
import DailyGoalChart from '../../Charts/DailyGoalChart';

const TODAY = dayjs().format("YYYY-MM-DD")

const Dashboard = ()=>
{


    const [nxpcPrice, setNXPCPrice] = useState({
        vnd: 0,
        usd: 0
    })
    const [usdPrice, setUSDPrice] = useState<number>(0)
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

    const totalMonthValue = monthlyIncome.bossIncome + monthlyIncome.farmIncome + monthlyIncome.marketIncome
    const percent = dailyGoal > 0 ? Number((totalMonthValue / (dailyGoal*30))*100).toFixed(2) : 0

    const [monthlyValue, setMonthlyValue] = useState<{ day: string; profit: number; }[]>([])
    const [weeklyValue, setWeeklyValue] = useState<number>(0)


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

                while(i < length)
                {
                    const day = boss[i].date
                    const profit = boss[i].value + market[i].value + farm[i].value

                    const obj: {day: string, profit: number} = {day: day, profit: profit}
                    value.push(obj)

                    i++;
                }

                setMonthlyValue(value)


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

    useEffect(()=>
    {
        const fetch = async ()=>
        {
            try
            {
                const [data1, data2] = await Promise.allSettled([
                    getNXPCPrice(),
                    getUSDInVND()
                ])

                if(data1.status === "fulfilled") setNXPCPrice(data1.value);
                if(data2.status === "fulfilled") setUSDPrice(data2.value.VND);

            }catch(err)
            {
                return err
            }
        }
        fetch()

        const interval = setInterval(fetch, 300_000)

        return ()=> clearInterval(interval)

    }, [])



    const pieData = [
        { name: "Boss Income", value: monthlyIncome.bossIncome },
        { name: "Farm Income", value: monthlyIncome.farmIncome },
        { name: "Marketplace", value: monthlyIncome.marketIncome },
    ];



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
                <NXPCPrice price={nxpcPrice.usd}/>
                <NXPCtoVND price={nxpcPrice.vnd}/>
                <USDtoVND price={usdPrice}/>
            </div>

            <div className={scss.container3}>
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
