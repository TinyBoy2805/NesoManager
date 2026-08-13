import { create } from 'zustand';
import { getNXPCPrice } from './CoinGecko';
import { getUSDInVND } from './USDRate';



type CurrencyState =
{
    NXPC_IN_VND: number,
    NXPC_IN_USD: number,
    USD_IN_VND: number,
    fetchCurrency: ()=> Promise<void>,
}


export const useCurrencyStore = create<CurrencyState>((set)=>
({
    NXPC_IN_VND: 0,
    NXPC_IN_USD: 0,
    USD_IN_VND: 0,
    fetchCurrency: async ()=>
    {
        const [data1, data2] = await Promise.allSettled([
            getNXPCPrice(),
            getUSDInVND()
        ])

        set({
            NXPC_IN_VND: (data1.status === 'fulfilled') ? data1.value.vnd : 0,
            NXPC_IN_USD: (data1.status === 'fulfilled') ? data1.value.usd : 0,
            USD_IN_VND: (data2.status === 'fulfilled') ? data2.value.VND : 0,
        })
    }
}))


