
import { AttachMoney, Calculate, Diamond, Paid, Payments, Sync } from '@mui/icons-material'
import scss from './Finance.module.scss'
import { useEffect, useState } from 'react'
import { getUSDInVND } from '../../../utils/USDRate'
import { getNXPCPrice } from '../../../utils/CoinGecko'


const formatCurrency = (value: string): string =>
{
    return Number(value).toLocaleString("en-US");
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

    const [price, setPrice] = useState({
        nxpcInVND: 0,
        nxpcInUSD: 0,
        usdInVND: 0
    })

    useEffect(()=>
    {

        const fetchData = async ()=>
        {
            try
            {
                const [data1, data2] = await Promise.allSettled([
                    getUSDInVND(),
                    getNXPCPrice()
                ])

                if(data1.status === "fulfilled") setPrice(prev=>({...prev, usdInVND: data1.value.VND}))
                if(data2.status === "fulfilled") setPrice(prev=>({...prev, nxpcInUSD: data2.value.usd, nxpcInVND: data2.value.vnd}))
            }catch(err)
            {
                console.log(err)
            }
        }
        fetchData()


    }, [])

    const convertMoney = (money: number, from: string, to: string): number =>
    {
        if(from === "NXPC")
        {
            switch(to)
            {
                case "USD":
                    return money * price.nxpcInUSD
                case "VND":
                    return money * price.nxpcInVND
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
                    return (price.nxpcInUSD) ? money / price.nxpcInUSD : 0
                case "VND":
                    return money * price.usdInVND
                case "NESO":
                    return ((price.nxpcInUSD) ? money / price.nxpcInUSD : 0) * NESO_RATE
                default:
                    return money;
            }
        }
        if(from === "VND")
        {
            switch(to)
            {
                case "USD":
                    return (price.usdInVND) ? money / price.usdInVND : 0
                case "NXPC":
                    return (price.nxpcInVND) ? money / price.nxpcInVND : 0
                case "NESO":
                    return ((price.nxpcInVND) ? money / price.nxpcInVND : 0) * NESO_RATE
                default:
                    return money;
            }
        }

        if(from === "NESO")
        {
            switch(to)
            {
                case "USD":
                    return (money / NESO_RATE) * price.nxpcInUSD
                case "VND":
                    return (money / NESO_RATE) * price.nxpcInVND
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

    return (
        <div className={scss.container}>

            <div className={scss.currency}>
                <div className={`${scss.box} ${scss.neso}`}>
                    <Paid className={scss.icon} style={{color: "#858AE3"}}/>
                    <div className={scss.content}>
                        <p className={scss.title}>Current neso</p>
                        <p className={scss.value} style={{color: "#858AE3"}}>100k</p>
                    </div>
                </div>
                <div className={`${scss.box} ${scss.nxpc}`}>
                    <Diamond className={scss.icon} style={{color: "#BCE784"}}/>
                    <div className={scss.content}>
                        <p className={scss.title}>Current nxpc</p>
                        <p className={scss.value} style={{color: "#BCE784"}}>45</p>
                    </div>
                </div>
                <div className={`${scss.box} ${scss.usd}`}>
                    <AttachMoney className={scss.icon} style={{color: "#2DE1C2"}}/>
                    <div className={scss.content}>
                        <p className={scss.title}>Current usd</p>
                        <p className={scss.value} style={{color: "#2DE1C2"}}>15</p>
                    </div>
                </div>
                <div className={`${scss.box} ${scss.vnd}`}>
                    <Payments className={scss.icon} style={{color: "#FFC857"}}/>
                    <div className={scss.content}>
                        <p className={scss.title}>Current vnd</p>
                        <p className={scss.value} style={{color: "#FFC857"}}>200k</p>
                    </div>
                </div>

            </div>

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


        </div>
    )
}

export default Finance

