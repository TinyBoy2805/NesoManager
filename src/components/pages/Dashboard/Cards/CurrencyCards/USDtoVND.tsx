import { AttachMoney } from '@mui/icons-material'
import scss from './../../Dashboard.module.scss'
import type { priceType } from './NXPCPrice'
import { formatCurrency } from "../../../../../utils/formatCurrency"




const USDtoVND = (props: priceType)=>
{

    return(
        <div className={scss.currency}>
            <div className={scss.title}>
                USD in VND
                <AttachMoney/>
            </div>
            <div className={scss.dataContainer}>
                <p className={scss.data} style={{color: "#BCE784"}}>
                    {formatCurrency(Math.trunc(props.price))}
                </p>
                <p className={scss.unit}>
                    VND
                </p>
            </div>
        </div>
    )
}

export default USDtoVND
