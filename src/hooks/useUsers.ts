import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchUsers } from "@/features/users/usersSlice";
import type { RootState, AppDispatch } from "@/store/store";

export function useUsers() {
  const dispatch = useDispatch<AppDispatch>();
  const { list: users, loading } = useSelector((state: RootState) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return { users, loading };
}

export function useUsersActions() {
  const dispatch = useDispatch<AppDispatch>();

  return {
    addUsers: (newUsers: any[]) => dispatch({
      type: "users/addMany",
      payload: newUsers
    }),
  };
}
