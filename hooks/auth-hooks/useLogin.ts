import { api } from "@/lib/api";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import { UserType } from "@/lib/types";

interface DataBody {
  email: string;
  password: string;
}

interface DataResponseType {
  message: string;
  user: UserType;
}

const loginUser = async (data: DataBody): Promise<DataResponseType> => {
  const result = await api.post<DataResponseType>(`/users/auth/login`, data);
  return result.data;
};

const useLogin = (): UseMutationResult<
  DataResponseType,
  AxiosError,
  DataBody
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: loginUser,

    onSuccess: (data) => {
      // console.log(data.message);
      queryClient.setQueryData(["current-user"], data.user);
    },
  });
};

export default useLogin;
