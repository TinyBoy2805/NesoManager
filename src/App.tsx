
import { useEffect } from "react";
import Contents from "./components/Contents/Contents";
import Sidebar from "./components/Sidebar/Sidebar";
import { useCurrencyStore } from "./utils/CurrencyStore";
import { useGoalStore } from "./utils/GoalStore";



const App = () =>
{


  const { fetchCurrency } = useCurrencyStore()
  const { fetchDailyGoal } = useGoalStore()


  useEffect(()=>
  {
      fetchCurrency();
      fetchDailyGoal();
  }, [fetchCurrency, fetchDailyGoal])

  return (
    <div className="App">
      <Sidebar/>
      <Contents/>
    </div>
  );
}


export default App;
