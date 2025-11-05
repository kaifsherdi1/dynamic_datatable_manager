import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ColumnItem {
  id: string;
  label: string;
  visible: boolean;
}

interface ColumnsState {
  columns: ColumnItem[];
}

const initialState: ColumnsState = {
  columns: [
    { id: "name", label: "Name", visible: true },
    { id: "email", label: "Email", visible: true },
    { id: "age", label: "Age", visible: true },
    { id: "role", label: "Role", visible: true }
  ]
};

const columnsSlice = createSlice({
  name: "columns",
  initialState,
  reducers: {
    toggleVisible(state, action: PayloadAction<string>) {
      const col = state.columns.find(c => c.id === action.payload);
      if (col) col.visible = !col.visible;
    },
    addColumn(state, action: PayloadAction<{ id: string; label: string }>) {
      state.columns.push({ ...action.payload, visible: true });
    }
  }
});

export const { toggleVisible, addColumn } = columnsSlice.actions;
export default columnsSlice.reducer;
