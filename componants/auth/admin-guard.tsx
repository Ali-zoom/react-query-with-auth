"use client";

import useCurrentUser from "@/hooks/auth-hooks/useCurrentUser";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

export default function AdminGuard({ children }: { children: ReactNode }) {
  const { data: user, isPending, isError } = useCurrentUser();
  const router = useRouter();

  useEffect(() => {
    if (isPending) return;

    if (isError || !user) {
      router.replace("/login");
    } else if (user.role !== "USER") {
      router.replace("/unauthorized");
    }
  }, [user, isPending, isError, router]);

  if (isPending) {
    return <h1>pending .....</h1>;
  }

  if (isError || !user || user.role !== "USER") {
    return null;
  }

  return <>{children}</>;
}
