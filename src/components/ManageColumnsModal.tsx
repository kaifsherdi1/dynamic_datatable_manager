"use client";
import { useState } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, FormControlLabel, Checkbox, TextField, Stack
} from "@mui/material";
import { useColumns } from "@/hooks/useColumns";

export default function ManageColumnsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { columns, toggleColumn, addColumn } = useColumns();
  const [newLabel, setNewLabel] = useState("");

  const handleAdd = () => {
    if (!newLabel.trim()) return;
    const id = newLabel.toLowerCase().replace(/\s+/g, "_");
    addColumn(id, newLabel);
    setNewLabel("");
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent sx={{ mt: 2 }}>
        {columns.map((c) => (
          <FormControlLabel
            key={c.id}
            control={<Checkbox checked={c.visible} onChange={() => toggleColumn(c.id)} />}
            label={c.label}
          />
        ))}

        <Stack direction="row" alignItems="center" gap={1} sx={{ mt: 3 }}>
          <TextField
            size="small"
            label="New Column Label"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
          />
          <Button variant="contained" onClick={handleAdd}>Add</Button>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
