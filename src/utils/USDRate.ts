import { api } from "./axios";

const URL = "https://open.er-api.com/v6/latest/USD"

export const getUSDInVND = async ()=>
{
    const {data} = await api.get(URL)
    return data?.rates
}

