import sunrise from "@meteocons/svg/fill/sunrise.svg";
import clearDay from "@meteocons/svg/fill/clear-day.svg";
import sunset from "@meteocons/svg/fill/sunset.svg";
import clearNight from "@meteocons/svg/fill/clear-night.svg";

export const getGreeting = (): [string, string] =>
{
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
        return ["Good Morning", sunrise];
    }

    if (hour >= 12 && hour < 17) {
        return ["Good Afternoon", clearDay];
    }

    if (hour >= 17 && hour < 21) {
        return ["Good Evening", sunset];
    }

    return ["Good Night", clearNight];
};
