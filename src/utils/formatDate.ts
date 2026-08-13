


export const formatDate1 = (dateString: string) =>
{
    const date = new Date(dateString);

    return date.toLocaleDateString("en-GB",
    {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

export const formatDate2 = (dateString: string, dayFirst: boolean = false) =>
{
    const date = new Date(dateString);

    return dayFirst ? date.toLocaleDateString("en-GB", { day: "2-digit", month: "short",}) : date.toLocaleDateString("en-GB", { month: "short", day: "2-digit"});
};
