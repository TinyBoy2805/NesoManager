

import { get, ref, update } from 'firebase/database'
import {create} from 'zustand'
import { db } from '../firebase/firebase'


type GoalStoreType =
{
    DAILY_GOAL: number,
    fetchDailyGoal: ()=> Promise<void>,
    updateDailyGoal: (newValue: string)=> Promise<void>
}


export const useGoalStore = create<GoalStoreType>((set)=>({

    DAILY_GOAL: 0,

    fetchDailyGoal: async ()=>
    {
        try
        {
            const data = await get(ref(db, "daily_goal")).then(snapshot => snapshot.exists() ? snapshot.val() : 0).catch(err=>console.log(err))
            set({
                DAILY_GOAL: data
            })
        }catch(err) {console.log(err)}
    },
    updateDailyGoal: async (newValue: string)=>
    {
        try
        {
            await update(ref(db), {
                daily_goal: Number(newValue)
            })
        }catch(err)
        {
            console.log(err)
        }
    }
}))
