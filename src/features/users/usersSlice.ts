import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers } from "@/api/usersApi";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const data = await getUsers();
  return data;
});

type UsersState = { list: any[]; loading: boolean };

const initialState: UsersState = {
  list: [],
  loading: false
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    // allow importing or adding users via plain action { type: 'users/addMany', payload: [] }
    addMany(state, action) {
      if (!Array.isArray(action.payload)) return;
      state.list = [...state.list, ...action.payload];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state) => {
        // ensure loading flag is cleared on error so UI doesn't show infinite spinner
        state.loading = false;
      });
  }
});

export default usersSlice.reducer;
