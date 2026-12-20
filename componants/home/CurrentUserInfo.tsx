"use client";

import useCurrentUser from "@/hooks/auth-hooks/useCurrentUser";

const CurrentUserInfo = () => {
  const { data, isLoading } = useCurrentUser();
  //   if (isLoading) {
  //     return <p className="text-red-600">loading....</p>;
  //   }
  return (
    <div>
      {isLoading ? <h1>user name name</h1> : <h1>user name {data?.name}</h1>}
      {isLoading ? <h1>user name role</h1> : <h1>user name {data?.role}</h1>}
    </div>
  );
};

export default CurrentUserInfo;
