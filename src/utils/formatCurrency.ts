export const formatCurrency = (value: number): string =>
{
    if (isNaN(value)) return "";
    return Math.floor(value).toLocaleString("en-US");
};



export const formatCurrency2 = (value: number): string =>
{
    if (isNaN(value)) return "";
    let unit = ""
    if(value >= 1000 && value < 1000000)
    {
        value /= 1000;
        unit = "K"
    }
    else if(value >= 1000000 && value < 1000000000)
    {
        value /= 1000000;
        unit = "M"
    }
    else if(value >= 1000000000)
    {
        value /= 1000000000;
        unit = "B"
    }

    return (value).toLocaleString("en-US", {
        maximumFractionDigits: 2,
        minimumFractionDigits: 0,
    }) + unit;
};
