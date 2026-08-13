
import scss from './Contents.module.scss'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import BossIncome from '../pages/BossIncome/BossIncome';
import Marketplace from '../pages/MarketPlace/Marketplace';
import FarmIncome from '../pages/FarmIncome/FarmIncome';
import Statistics from '../pages/Statistics/Statistics';
import Dashboard from '../pages/Dashboard/Dashboard';
import Goal from '../pages/Goal/Goal';
import Header from '../Header/Header';
import { useEffect } from 'react';
import Finance from '../pages/Finance/Finance';
import Settings from '../pages/Settings/Settings';

const Contents = () =>
{

    const navigate = useNavigate()
    const location = useLocation()
    useEffect(()=>
    {
        if(location.pathname === "/") navigate("/dashboard");
    }, [])


    return (
        <>
            <div className={scss.content}>
                <Header/>
                <Routes>
                    <Route path="/dashboard" element={<Dashboard/>}/>
                    <Route path='/boss' element={<BossIncome/>}/>
                    <Route path='/market' element={<Marketplace/>}/>
                    <Route path='/farm' element={<FarmIncome/>}/>
                    <Route path='/goal' element={<Goal/>}/>
                    <Route path='/statistic' element={<Statistics/>}/>
                    <Route path='/finance' element={<Finance/>}/>
                    <Route path='/settings' element={<Settings/>}/>
                </Routes>
            </div>
        </>
    );
}

export default Contents;
