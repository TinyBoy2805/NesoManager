import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Delete, Edit } from '@mui/icons-material';
import PerformanceBar from '../PerformanceBar/PerformanceBar';
import { formatCurrency2 } from '../../utils/formatCurrency';
import { formatDate1 } from '../../utils/formatDate';


export type tablePropsType = {
    headerCells: string[],
    dataRows: {
      date: string,
      income: number,
      unit: string
    }[],
    highestValue: number,
    avgValue: number
    onDelete: (date: string)=>void
    setEdit: (value: boolean)=>void
    setEditValue: (data : {date: string, value: number})=>void
}





const BasicTable = (props: tablePropsType)=>
{



  return (
    <TableContainer
        component={Paper}
        sx={{
            backgroundColor: "#070512",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,.06)",
            boxShadow: "rgba(255, 255, 255, 0.05) 0px 6px 24px 0px, rgba(255, 255, 255, 0.08) 0px 0px 0px 1px",
            maxHeight: 500,
            overflowY: "auto",
        }}
    >
        <Table sx={{ minWidth: 600 }}>
            <TableHead>
                <TableRow>
                    {props.headerCells.map((value) => (
                        <TableCell
                            align='center'
                            key={value}
                            sx={{
                                color: "#858AE3",
                                fontWeight: 800,
                                fontSize: "16px",
                                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                                textTransform: "uppercase",
                                letterSpacing: "1px",
                            }}
                        >
                            {value}
                        </TableCell>
                    ))}
                </TableRow>
            </TableHead>

            <TableBody>
                {
                    props.dataRows.map((row) => (

                        <TableRow
                            key={row.date}
                            hover
                            sx={{
                                transition: ".2s",
                                "&:hover": {
                                    backgroundColor: "rgba(139,92,246,.08)",
                                },

                                "& td": {
                                    // color: "#fafafa",
                                    borderBottom: "1px solid rgba(255,255,255,.04)",
                                },
                            }}
                        >
                            <TableCell align='center'
                                sx={{
                                        color: "#fafafa",
                                        fontWeight: 500,

                                    }}>
                                    {formatDate1(row.date)}
                            </TableCell>

                            <TableCell
                                align='center'
                                sx={{
                                    color: "#BCE784",
                                    fontWeight: 600,
                                }}
                            >
                                {formatCurrency2(row.income)}
                            </TableCell>

                            <TableCell
                                align='center'
                                sx={{
                                    color: "#BCE784",
                                    fontWeight: 600,
                                    width: "200px",
                                    maxWidth: "200px",
                                }}
                            >
                                <PerformanceBar value={row.income} hightestValue={props.highestValue}/>
                            </TableCell>

                            <TableCell
                                align='center'
                                sx={{
                                    color: "#BCE784",
                                    fontWeight: 600,
                                    width: "200px",
                                    maxWidth: "200px"
                                }}
                            >
                                <div style={{
                                    // background: "yellow",
                                    width: "100%",
                                    display: "flex", alignItems: "center", justifyContent: "center"
                                }}>
                                    {
                                        (()=>
                                        {
                                            const fluctuation = Math.floor(((row.income - props.avgValue) / props.avgValue) * 100)

                                            if(fluctuation >= 0)
                                            {
                                                return (
                                                    <div style={{ width: "50%" ,display: "flex", gap: "8px", alignItems: "center", justifyContent: "flex-start", paddingLeft: "12%", color: "#BCE784"}}>
                                                        <span>↗</span>
                                                        <span>+{fluctuation}%</span>
                                                    </div>
                                                )
                                            }



                                            return (
                                                <div style={{ width: "50%", display: "flex", gap: "8px", alignItems: "center", justifyContent: "flex-start", paddingLeft: "12%", color: "#D1495B"}}>
                                                    <span>↘</span>
                                                    <span>-{Math.abs(fluctuation)}%</span>
                                                </div>
                                            )
                                        })()
                                    }
                                </div>
                            </TableCell>

                            <TableCell align='center'
                            sx={{
                                    color: "#fafafa",
                                    fontWeight: 500,

                                }}>
                                    {row.unit}
                            </TableCell>

                            <TableCell align='center'
                                sx={{
                                        color: "#fafafa",
                                        fontWeight: 500,

                                    }}>


                                    <div style={{
                                        display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"
                                    }}>
                                        <button
                                            style={{
                                                backgroundColor: "transparent",
                                                color: `#7e7e7e`,
                                                border: "none",
                                                transition: ".1s ease",
                                                cursor: "pointer",
                                            }}
                                            onMouseEnter={(e) =>
                                            {
                                                e.currentTarget.style.color = "#fafafa";
                                            }}
                                            onMouseLeave={(e) =>
                                            {
                                                e.currentTarget.style.color = "#7e7e7e";
                                            }}
                                            onClick={()=>
                                            {
                                                props.setEdit(true)
                                                props.setEditValue({
                                                    date: row.date,
                                                    value: 0
                                                })
                                            }}
                                        >
                                            <Edit/>
                                        </button>
                                        <button
                                            style={{
                                                backgroundColor: "transparent",
                                                color: `#7e7e7e`,
                                                border: "none",
                                                transition: ".1s ease",
                                                cursor: "pointer",
                                            }}
                                            onMouseEnter={(e) =>
                                            {
                                                e.currentTarget.style.color = "#D1495B";
                                            }}
                                            onMouseLeave={(e) =>
                                            {
                                                e.currentTarget.style.color = "#7e7e7e";
                                            }}
                                            onClick={()=>
                                            {
                                                props.onDelete(row.date)
                                            }}
                                        >
                                            <Delete/>
                                        </button>
                                    </div>

                            </TableCell>

                        </TableRow>
                    ))
                }
            </TableBody>
        </Table>
    </TableContainer>
  );
}
export default BasicTable
