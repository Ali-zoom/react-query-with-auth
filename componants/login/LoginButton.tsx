"use client";

import useLogin from "@/hooks/auth-hooks/useLogin";
import { useRouter } from "next/navigation";

const LoginButton = () => {
  const router = useRouter();
  const loginHook = useLogin();

  if (loginHook.isPending) {
    return <h1 className="text-emerald-500">loading .......</h1>;
  }

  const handelLoginSubmit = () => {
    loginHook.mutate(
      { email: "ali@email.com", password: "123456" },
      {
        onSuccess: () => {
          router.push("/");
        },
      },
    );
  };
  return (
    <div>
      <button className="bg-neutral-400 text-white" onClick={handelLoginSubmit}>
        login button
      </button>
    </div>
  );
};

export default LoginButton;
