
import { CheckCircle, Cancel } from '@mui/icons-material'
import { useState } from 'react'
import { formatCurrency2 } from '../../../utils/formatCurrency'
import scss from './Goal.module.scss'
import type { KPICardType } from './Goal'
import MiniIncomeAnalysis from './MiniIncomeAnalysis'
import { formatDate1 } from '../../../utils/formatDate'

const KPICard = (props: KPICardType)=>
{

    const color = props.reached ? "#BCE784" : "#D1495B"
    const [open, setOpen] = useState<boolean>(false)

    return (
        <li className={props.reached ? scss.reached : ""} onClick={()=>{setOpen(true)}}>
            {
                open && <div className={scss.overlay} onClick={(e)=>{e.stopPropagation(); setOpen(false)}}></div>
            }
            {
                open && <MiniIncomeAnalysis dailyGoal={props.dailyGoal} date={formatDate1(props.date)} reached={props.reached} unit={props.unit} value={props.value}/>
            }
            <div className={scss.left}>
                <p className={scss.date}>{formatDate1(props.date)}</p>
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

export default KPICard
