export enum UserRole {
  ADMIN = "ADMIN",
  USER = "USER",
}

export type UserType = {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  profileImage: string | null;
  createdAt: string;
  updatedAt: string;
};
