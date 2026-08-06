import {api} from './axios'


const URL = "https://api.coingecko.com/api/v3/simple/price?ids=nexpace&vs_currencies=usd,vnd"


export const getNXPCPrice = async ()=>
{
    const {data} = await api.get(URL)
    return data?.nexpace
}

