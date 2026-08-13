import BasicTable from "../../Tables/BasicTable"
import { formatCurrency2 } from "../../../utils/formatCurrency"
import scss from './BossIncome.module.scss'
import { Add, Close, Edit, Equalizer, Savings, TrendingUp } from "@mui/icons-material"
import { useEffect, useState } from "react"
import { get, limitToLast, orderByKey, query, ref, remove, set, update } from "firebase/database"
import { db } from "../../../firebase/firebase"
import AreaChartComponent from "../../Charts/AreaChartComponent"

const headerCells = [
    "Date",
    "Gross Income",
    "Performance",
    "vs Avg",
    "Unit",
    "Action"
]


const BossIncome = ()=>
{

    const [open, setOpen] = useState<boolean>(false)
    const [edit, setEdit] = useState<boolean>(false)
    const [editValue, setEditValue] = useState<{date: string, value: number}>({
        date: "",
        value: 0
    })
    const [income, setIncome] = useState<{date: string, value: number}>({
        date: "",
        value: 0
    })
    const [data, setData] = useState<Record<string, {date: string, value: number}>>({})
    // const [tableData, setTableData] = useState<{date: string, income: string, unit: string}[]>([])
    const [badgeValue, setBadgeValue] = useState({
        total: 0,
        highest: 0,
        avg: 0
    })
    const addIncome = async ()=>
    {
        if(income.date === "")
        {
            window.alert("Please fill all the input")
            return;
        }

        const bossIncomeRef = ref(db, `boss_income/${income.date}`)
        await set(bossIncomeRef, {
            date: income.date,
            value: income.value
        })
    }

    const convertRawDataToTableData = (rawData: Record<string, {date: string, value: number}>): {date: string, income: number, unit: string}[]=>
    {
        const objs: {date: string, income: number, unit: string}[] = []

        Object.values(rawData).forEach((dt)=>
        {
            const obj: {date: string, income: number, unit: string} = {date: dt.date, income: dt.value, unit: "neso"}
            objs.push(obj)
        })

        return objs
    }

    const converRawDataToAreaChartData = (rawData: Record<string, {date: string, value: number}>): {day: string, profit: number}[]=>
    {
        const objs: {day: string, profit: number}[] = []
        Object.values(rawData).forEach((dt)=>
        {
            const obj: {day: string, profit: number} = {day: dt.date, profit: dt.value}
            objs.push(obj)
        })
        return objs
    }


    const getBadgeValues = (rawData: Record<string, {date: string, value: number}>)=>
    {
        if(!data) return;
        let cnt = 0;
        let total = 0;
        let highest = 0;

        Object.values(rawData).forEach((dt)=>
        {
            cnt++;
            total += dt.value;
            highest = Math.max(highest, dt.value);
        })

        const avg = total/cnt;
        setBadgeValue({
            total: total,
            highest: highest,
            avg: avg
        })
    }


    const deleteRow = async (id: string)=>
    {
        try
        {
            await remove(ref(db, `boss_income/${id}`))
            await getIncomes()
        }catch(err)
        {
            console.log(err)
        }
    }

    const editRow = async (id: string, newValue: number)=>
    {
        try
        {
            const bossIncomeRef = ref(db, `boss_income/${id}`)
            await update(bossIncomeRef, {
                value: newValue
            })
        }catch(err)
        {
            console.log(err)
        }
    }

    const getIncomes = async ()=>
    {
        const q = query(
            ref(db, "boss_income"),
            orderByKey(),
            limitToLast(30)
        )

        await get(q).then(snapshot=>
        {
            if(snapshot.exists())
            {
                setData(snapshot.val())
                getBadgeValues(snapshot.val())
            }else setData({})
        })
        .catch((err)=>
        {
            console.log(err)
        })
    }

    useEffect(()=>
    {
        getIncomes()
    }, [])







    return(
        <div className={scss.bossContainer}>

            {
                open ?
                (
                    <form action="" className={scss.modal}>
                        <button className={scss.close} onClick={(e)=>
                            {
                                e.preventDefault();
                                setOpen(false)
                            }}>
                            <Close/>
                        </button>
                        <h3>Daily Boss Income</h3>
                        <label htmlFor="">
                            Date
                            <input type="date" onChange={(e)=>
                                {
                                    setIncome(prev => ({
                                        ...prev, date: e.target.value
                                    }))

                                }}/>
                        </label>
                        <label htmlFor="">
                            Income
                            <input type="number" onChange={(e)=>
                                {
                                    setIncome(prev => ({
                                        ...prev, value: Number(e.target.value)
                                    }))

                                }}/>
                        </label>
                        <button className={scss.add} onClick={async (e)=>
                            {
                                e.preventDefault();
                                addIncome();
                                setOpen(false)
                                await getIncomes()
                            }}><Add/> Add</button>
                    </form>
                ):
                ""
            }
            {
                (edit && editValue.date!=="") ?
                (
                    <form action="" className={scss.modal}>
                        <button className={scss.close} onClick={(e)=>
                            {
                                e.preventDefault();
                                setEdit(false)
                            }}>
                            <Close/>
                        </button>
                        <h3>Edit Boss Income</h3>
                        <label htmlFor="">
                            Date
                            <input type="text" disabled value={editValue.date}/>
                        </label>
                        <label htmlFor="">
                            Income
                            <input type="number" onChange={(e)=>
                                {
                                    setEditValue(prev => ({
                                        ...prev, value: Number(e.target.value)
                                    }))

                                }}/>
                        </label>
                        <button className={scss.add} onClick={async (e)=>
                            {
                                e.preventDefault();
                                editRow(editValue.date, editValue.value);
                                setEdit(false)
                                await getIncomes()
                            }}><Edit/> Edit</button>
                    </form>
                ):
                ""
            }

            <div className={scss.action}>
                <button onClick={()=>
                    {
                        setOpen(true)
                    }}><Add/> Add Income</button>
            </div>
            <div className={scss.cardContainer}>
                <div className={scss.box}>
                    <div className={scss.title}>
                        Total this month
                        <Savings/>
                    </div>
                    <div className={scss.dataContainer}>
                        <p className={scss.data} style={{color: "#858AE3"}}>
                            {formatCurrency2(badgeValue.total)}
                        </p>
                        <p className={scss.unit}>
                            Neso
                        </p>
                    </div>
                </div>
                <div className={scss.box}>
                    <div className={scss.title}>
                        Highest Day
                        <TrendingUp/>
                    </div>
                    <div className={scss.dataContainer}>
                        <p className={scss.data} style={{color: "#BCE784"}}>
                            {formatCurrency2(badgeValue.highest)}
                        </p>
                        <p className={scss.unit}>
                            Neso
                        </p>
                    </div>
                </div>
                <div className={scss.box}>
                    <div className={scss.title}>
                        Average / Day
                        <Equalizer/>
                    </div>
                    <div className={scss.dataContainer}>
                        <p className={scss.data} style={{color: "#2DE1C2"}}>
                            {formatCurrency2(badgeValue.avg)}
                        </p>
                        <p className={scss.unit}>
                            Neso
                        </p>
                    </div>
                </div>
            </div>
            <div className={scss.chartContainer}>
                <div className={scss.chart}>
                    <h3>Boss Income Trend</h3>
                    <AreaChartComponent data={converRawDataToAreaChartData(data)}/>
                </div>
            </div>
            <div className={scss.table}>
                <BasicTable
                    headerCells={headerCells}
                    dataRows={convertRawDataToTableData(data)}
                    onDelete={deleteRow}
                    highestValue={badgeValue.highest}
                    avgValue={badgeValue.avg}
                    setEdit={setEdit}
                    setEditValue={setEditValue}
                />
            </div>
        </div>
    )
}

export default BossIncome
