import { CalendarMonth, CheckCircle, Cancel } from "@mui/icons-material"
import { formatCurrency2 } from "../../../utils/formatCurrency"
import scss from './Goal.module.scss'
import type { KPICardType } from "./Goal"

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

export default MiniIncomeAnalysis
