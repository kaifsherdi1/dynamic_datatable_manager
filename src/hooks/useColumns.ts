import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { toggleVisible, addColumn } from "@/features/columns/columnsSlice";

export function useColumns() {
  const dispatch = useDispatch<AppDispatch>();
  const columns = useSelector((state: RootState) => state.columns.columns);

  return {
    columns,
    toggleColumn: (id: string) => dispatch(toggleVisible(id)),
    addColumn: (id: string, label: string) => dispatch(addColumn({ id, label }))
  };
}
