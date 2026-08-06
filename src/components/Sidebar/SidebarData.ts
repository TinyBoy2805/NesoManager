
// <Home size="32" color="#fafafa" variant="Bold"/>

type SidebarTabType =
{
    title: string,
    route: string,
    icon: SvgIconComponent
}


import { Dashboard, Pets, type SvgIconComponent, Storefront, Carpenter, Flag, BarChart, Favorite, Calculate, Settings, Savings } from "@mui/icons-material";
//home, news, games, tools, config
export const SidebarData: SidebarTabType[] = [
    {
        title: 'Dashboard',
        route: '/dashboard',
        icon: Dashboard
    },
    {
        title: 'Boss Income',
        route: '/boss',
        icon: Pets
    },
    {
        title: 'Marketplace',
        route: '/market',
        icon: Storefront
    },
    {
        title: 'Farm Income',
        route: '/farm',
        icon: Carpenter
    },
    {
        title: 'Goal',
        route: '/goal',
        icon: Flag
    },
    {
        title: 'Statistics',
        route: '/statistic',
        icon: BarChart
    },
    {
        title: 'Finance',
        route: '/finance',
        icon: Savings
    },
    {
        title: 'Expenditure',
        route: '/expenditure',
        icon: Calculate
    },
    {
        title: 'My Love',
        route: '/mylove',
        icon: Favorite
    },
    {
        title: 'Settings',
        route: '/settings',
        icon: Settings
    },
]
