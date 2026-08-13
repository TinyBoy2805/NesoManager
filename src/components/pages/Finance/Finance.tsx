import { AttachMoney, Calculate, CurrencyExchange, Diamond, Paid, Payments, Sync } from '@mui/icons-material'
import scss from './Finance.module.scss'
import { useEffect, useState } from 'react'
import { get, ref } from 'firebase/database'
import { db } from '../../../firebase/firebase'
import { formatCurrency2 } from '../../../utils/formatCurrency'
import { ArrowRight } from 'iconsax-reactjs'
import { useCurrencyStore } from '../../../utils/CurrencyStore'
import { FIVE_MINUTES } from '../Dashboard/Dashboard'

const formatCurrency = (value: string): string =>
{
    return (Number(value)).toLocaleString("en-US");
};

const getFontSize = (text: string) =>
{
    if (text.length <= 30) return "40px";
    if (text.length <= 50) return "32px"
    return "20px";
};

const NESO_RATE = 100_000;

const Finance = ()=>
{

    const {
        USD_IN_VND,
        NXPC_IN_USD,
        NXPC_IN_VND,
        fetchCurrency
    } = useCurrencyStore()

    useEffect(()=>
    {
        const interval = setInterval(fetchCurrency, FIVE_MINUTES)
        return ()=> clearInterval(interval)
    }, [fetchCurrency])

    const convertMoney = (money: number, from: string, to: string): number =>
    {
        if(from === "NXPC")
        {
            switch(to)
            {
                case "USD":
                    return money * NXPC_IN_USD
                case "VND":
                    return money * NXPC_IN_VND
                case "NESO":
                    return money * NESO_RATE
                default:
                    return money;
            }
        }
        if(from === "USD")
        {
            switch(to)
            {
                case "NXPC":
                    return (NXPC_IN_USD) ? money / NXPC_IN_USD : 0
                case "VND":
                    return money * USD_IN_VND
                case "NESO":
                    return ((NXPC_IN_USD) ? money / NXPC_IN_USD : 0) * NESO_RATE
                default:
                    return money;
            }
        }
        if(from === "VND")
        {
            switch(to)
            {
                case "USD":
                    return (USD_IN_VND) ? money / USD_IN_VND : 0
                case "NXPC":
                    return (NXPC_IN_VND) ? money / NXPC_IN_VND : 0
                case "NESO":
                    return ((NXPC_IN_VND) ? money / NXPC_IN_VND : 0) * NESO_RATE
                default:
                    return money;
            }
        }

        if(from === "NESO")
        {
            switch(to)
            {
                case "USD":
                    return (money / NESO_RATE) * NXPC_IN_USD
                case "VND":
                    return (money / NESO_RATE) * NXPC_IN_VND
                case "NXPC":
                    return (money / NESO_RATE)
                default:
                    return money
            }
        }

        return money
    }

    const [swap, setSwap] = useState({
        from: "NXPC",
        to: "NXPC"
    })

    const [fromValue, setFromValue] = useState<string>("0")


    const handleSelectUnit = (unit: string, isFrom: boolean)=>
    {
        setSwap(prev => ({
            ...prev, [isFrom ? "from" : "to"]: unit
        }))
    }

    const handleSwap = ()=>
    {
        setSwap(prev =>({
            from: prev.to,
            to: prev.from
        }))
    }

    const toValue = convertMoney(Number(fromValue), swap.from, swap.to)
    const [totalNeso, setTotalNeso] = useState<number>(0)


    useEffect(()=>
    {
        const getTotalNeso = async ()=>
        {
            try
            {

                const bossIncomes: Record<string, {date: string, value: number}> = await get(ref(db, "boss_income")).then((snapshot)=>(snapshot.exists() ? snapshot.val() : {})).catch(err=>{console.error(err)})
                const marketIncomes: Record<string, {date: string, value: number}> = await get(ref(db, "market_income")).then((snapshot)=>(snapshot.exists() ? snapshot.val() : {})).catch(err=>{console.error(err)})
                const farmIncomes: Record<string, {date: string, value: number}> = await get(ref(db, "farm_income")).then((snapshot)=>(snapshot.exists() ? snapshot.val() : {})).catch(err=>{console.error(err)})

                let totalNeso = 0;
                Object.values(bossIncomes).forEach((data)=>
                {
                    totalNeso += data.value
                })
                Object.values(marketIncomes).forEach((data)=>
                {
                    totalNeso += data.value
                })
                Object.values(farmIncomes).forEach((data)=>
                {
                    totalNeso += data.value
                })

                setTotalNeso(totalNeso)


            }catch(err){ console.error(err) }
        }
        getTotalNeso()
    }, [])


    return (
        <div className={scss.container}>

            <div className={scss.currency}>
                <div className={`${scss.box} ${scss.neso}`}>
                    <Paid className={scss.icon} style={{color: "#858AE3"}}/>
                    <div className={scss.content}>
                        <p className={scss.title}>Current neso</p>
                        <p className={scss.value} style={{color: "#858AE3"}}>{formatCurrency2(totalNeso)}</p>
                    </div>
                </div>
                <div className={`${scss.box} ${scss.nxpc}`}>
                    <Diamond className={scss.icon} style={{color: "#BCE784"}}/>
                    <div className={scss.content}>
                        <p className={scss.title}>Current nxpc</p>
                        <p className={scss.value} style={{color: "#BCE784"}}>{formatCurrency2(totalNeso / NESO_RATE)}</p>
                    </div>
                </div>
                <div className={`${scss.box} ${scss.usd}`}>
                    <AttachMoney className={scss.icon} style={{color: "#2DE1C2"}}/>
                    <div className={scss.content}>
                        <p className={scss.title}>Current usd</p>
                        <p className={scss.value} style={{color: "#2DE1C2"}}>{formatCurrency2((totalNeso/NESO_RATE)*NXPC_IN_USD)}</p>
                    </div>
                </div>
                <div className={`${scss.box} ${scss.vnd}`}>
                    <Payments className={scss.icon} style={{color: "#FFC857"}}/>
                    <div className={scss.content}>
                        <p className={scss.title}>Current vnd</p>
                        <p className={scss.value} style={{color: "#FFC857"}}>{formatCurrency2((totalNeso/NESO_RATE)*NXPC_IN_USD*USD_IN_VND)}</p>
                    </div>
                </div>

            </div>

            <div className={scss.container2}>
                <div className={scss.converter}>
                    <header>
                        <h3><Calculate style={{color: "#858AE3"}}/> Quick Converter</h3>
                    </header>
                    <div className={scss.converterContent}>
                        <div className={scss.box}>
                            <p>From</p>
                            <div className={scss.input}>
                                <input type="text" value={fromValue || ""} onChange={(e)=>
                                    {
                                        const raw = e.target.value.replace(/,/g, "")


                                        if(/^\d*\.?\d*$/.test(raw)) setFromValue(raw);

                                    }}
                                    maxLength={20}
                                    style={{
                                        fontSize: getFontSize(fromValue)
                                    }}
                                />
                                <div className={scss.maxBtn} onClick={()=>
                                    {
                                        switch(swap.from)
                                        {
                                            case "NESO":
                                                setFromValue((totalNeso.toString()))
                                                break;
                                            case "NXPC":
                                                setFromValue(((totalNeso / NESO_RATE).toString()))
                                                break;
                                            case "USD":
                                                setFromValue((((totalNeso/NESO_RATE)*NXPC_IN_USD).toString()))
                                                break;
                                            case "VND":
                                                setFromValue((((totalNeso/NESO_RATE)*NXPC_IN_USD*USD_IN_VND).toString()))
                                                break;
                                            default:
                                                setFromValue("0")
                                                break;
                                        }

                                    }}>Max</div>
                                <select onChange={(e)=>
                                    {
                                        handleSelectUnit(e.target.value, true)
                                    }} value={swap.from}
                                >
                                    <option value="NXPC">NXPC</option>
                                    <option value="USD">USD</option>
                                    <option value="VND">VND</option>
                                    <option value="NESO">NESO</option>
                                </select>
                            </div>
                        </div>
                        <button className={scss.reverse} onClick={()=>{handleSwap()}}><Sync/></button>
                        <div className={scss.box}>
                            <p>To</p>
                            <div className={scss.input}>
                                <input type="text"
                                    disabled
                                    maxLength={100}
                                    style={{
                                        fontSize: getFontSize(String(toValue))
                                    }}
                                    value={formatCurrency(String(toValue))}
                                />
                                <select onChange={(e)=>
                                    {
                                        handleSelectUnit(e.target.value, false)
                                    }} value={swap.to}
                                >
                                    <option value="NXPC">NXPC</option>
                                    <option value="USD">USD</option>
                                    <option value="VND">VND</option>
                                    <option value="NESO">NESO</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={scss.rate_board}>
                    <header>
                        <CurrencyExchange style={{color: "#858AE3"}}/>
                        <h3>Exchange Rates</h3>
                    </header>
                    <div className={scss.rate_content}>
                        <div className={scss.box}>
                            <h4 style={{color: "#858AE3"}}>NESO <ArrowRight/> NXPC</h4>
                            <p>{formatCurrency(`${NESO_RATE}`)} = 1 NXPC</p>
                        </div>
                        <div className={scss.box}>
                            <h4 style={{color: "#BCE784"}}>NXPC <ArrowRight/> USD</h4>
                            <p>1 = ${formatCurrency(NXPC_IN_USD.toString())}</p>
                        </div>
                        <div className={scss.box}>
                            <h4 style={{color: "#2DE1C2"}}>NXPC <ArrowRight/> VND</h4>
                            <p>1 = {formatCurrency(Math.floor(NXPC_IN_VND).toString())} &#8363;</p>
                        </div>
                        <div className={scss.box}>
                            <h4 style={{color: "#FFC857"}}>USD <ArrowRight/> VND</h4>
                            <p>1 = {formatCurrency(Math.floor(USD_IN_VND).toString())} &#8363;</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Finance

