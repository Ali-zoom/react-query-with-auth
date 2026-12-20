import { api } from "@/lib/api";
import { UserType } from "@/lib/types";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import axios from "axios";

const getCurrentUser = async (): Promise<UserType | null> => {
  try {
    const result = await api.get<UserType | null>(`/users/auth/current-user`);
    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401)
      return null;
    throw error;
  }
};

const useCurrentUser = (): UseQueryResult<UserType | null> => {
  const query = useQuery({
    queryKey: ["current-user"],
    queryFn: () => getCurrentUser(),
    staleTime: 1000 * 60 * 10, // 10 minutes
    gcTime: 1000 * 60 * 60, // 1 hour

    refetchOnWindowFocus: false,
    retry: false,
  });
  return query;
};

export default useCurrentUser;
