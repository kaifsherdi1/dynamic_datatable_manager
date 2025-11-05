"use client";

import { useState, useMemo } from "react";
import { useUsers, useUsersActions } from "@/hooks/useUsers";
import { useColumns } from "@/hooks/useColumns";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TableSortLabel, TextField, TablePagination, Box, CircularProgress, Button
} from "@mui/material";
import ManageColumnsModal from "./ManageColumnsModal";
import { parseCSV, exportCSV } from "@/api/csv";

type Order = "asc" | "desc";

export default function UserTable() {
  const { users = [], loading } = useUsers();
  const { addUsers } = useUsersActions();
  const { columns = [] } = useColumns();

  const visibleColumns = columns.filter((c: any) => c.visible);

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [orderBy, setOrderBy] = useState("name");
  const [order, setOrder] = useState<Order>("asc");
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

  const filtered = useMemo(() => {
    if (!users) return [];
    return users.filter((u: any) =>
      Object.values(u).join(" ").toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  const sorted = useMemo(() => {
    const sortedData = [...filtered].sort((a: any, b: any) => {
      const valA = a[orderBy];
      const valB = b[orderBy];

      if (typeof valA === "number" && typeof valB === "number") {
        return order === "asc" ? valA - valB : valB - valA;
      }

      return order === "asc"
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });
    return sortedData;
  }, [filtered, orderBy, order]);

  const handleSort = (column: string) => {
    const isAsc = orderBy === column && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(column);
  };

  const handlePageChange = (_e: any, newPage: number) => setPage(newPage);

  const handleImport = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    const parsed = await parseCSV(file);
    addUsers(parsed);
  };

  const handleExport = () => {
    exportCSV(users);
  };

  if (loading) {
    return (
      <Box textAlign="center" py={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Paper sx={{ p: 2 }}>
    <TextField
  fullWidth
  size="small"
  placeholder="Search..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  sx={{
    mb: 2,
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "#76b0ab",
      },
      "&:hover fieldset": {
        borderColor: "#5f8e8a",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#5f8e8a",
      },
    },
  }}
/>


      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2, gap: 1 }}>
        <Button variant="contained" onClick={() => setOpen(true)}  sx={{ backgroundColor: "#76b0ab", "&:hover": { backgroundColor: "#5f8e8a" } }}>
          Manage Columns
        </Button>

        <Button variant="outlined" component="label" sx={{
      borderColor: "#76b0ab",
      color: "#76b0ab",
      "&:hover": { borderColor: "#5f8e8a", color: "#5f8e8a" }
    }}>
          Import CSV
          <input hidden type="file" accept=".csv" onChange={handleImport} />
        </Button>

        <Button variant="outlined" onClick={handleExport} sx={{
      borderColor: "#76b0ab",
      color: "#76b0ab",
      "&:hover": { borderColor: "#5f8e8a", color: "#5f8e8a" }
    }}>
          Export CSV
        </Button>
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {visibleColumns.map((col: any) => (
                <TableCell key={col.id}>
                  <TableSortLabel
                    active={orderBy === col.id}
                    direction={order}
                    onClick={() => handleSort(col.id)}
                  >
                    {col.label}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {sorted
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((u: any, rowIndex: number) => (
                <TableRow key={u.id ?? `row-${rowIndex}`}>
                  {visibleColumns.map((col: any) => (
                    <TableCell key={col.id}>{u[col.id]}</TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={sorted.length}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[rowsPerPage]}
        onPageChange={handlePageChange}
      />

      {open && <ManageColumnsModal open={open} onClose={() => setOpen(false)} />}
    </Paper>
  );
}
