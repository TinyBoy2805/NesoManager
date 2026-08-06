import { Coin1 } from "iconsax-reactjs"
import scss from './../../Dashboard.module.scss'

export type priceType = {
    price: number
}

const NXPCPrice = (props: priceType)=>
{
    return(
        <div className={scss.currency}>
            <div className={scss.title}>
                NXPC in USD
                <Coin1/>
            </div>
            <div className={scss.dataContainer}>
                <p className={scss.data} style={{color: "#BCE784"}}>
                    {(props.price)}
                </p>
                <p className={scss.unit}>
                    USD
                </p>
            </div>
        </div>
    )
}

export default NXPCPrice
