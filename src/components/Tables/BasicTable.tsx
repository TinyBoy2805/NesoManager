import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Delete } from '@mui/icons-material';


export type tablePropsType = {
    headerCells: string[],
    dataRows: {
      date: string,
      income: string,
      unit: string
    }[],
    onDelete: (date: string)=>void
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
                {props.dataRows.map((row) => (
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

                            }}>{row.date}</TableCell>
                        <TableCell
                            align='center'
                            sx={{
                                color: "#BCE784",
                                fontWeight: 600,
                            }}
                        >
                            {row.income}
                        </TableCell>

                        <TableCell align='center'
                          sx={{
                                color: "#fafafa",
                                fontWeight: 500,

                            }}>{row.unit}</TableCell>
                        <TableCell align='center'
                          sx={{
                                color: "#fafafa",
                                fontWeight: 500,

                            }}>
                                <button
                                    style={{
                                        backgroundColor: "transparent",
                                        color: "#fafafa",
                                        border: "none",
                                        transition: ".3s ease",
                                        cursor: "pointer",
                                    }}
                                    onClick={()=>
                                    {
                                        props.onDelete(row.date)
                                    }}
                                ><Delete/></button>
                            </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    </TableContainer>
  );
}
export default BasicTable
