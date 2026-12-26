import axiosInstance from "./axiosInstance";

export interface User {
  user_mem_id?: number;
  user_name: string;
  user_email: string;
  user_mobile_no: string;
  alternate_mobile_no?: string;
  dob?: string;
  doj?: string;
  dol?: string;
  address?: string;
  id_verification?: string;
  id_proof?:string;
  role?: string;
  gender?: string;
  status?: string;
  photo?: string;
  is_admin?: boolean;
}

// Assumed endpoints and response shape ({ data }). Change them here to match your backend.
export const userApi = {
  list: async () => (await axiosInstance.get<{ data: User[] }>("/users")).data.data,
  get: async (id: number) => (await axiosInstance.get<{ data: User }>(`/users/${id}`)).data.data,
  save: (user: User) =>
    user.user_mem_id
      ? axiosInstance.put(`/users/${user.user_mem_id}`, user)
      : axiosInstance.post("/users", user),
  remove: (id: number) => axiosInstance.delete(`/users/${id}`),
};

export function currentUser(): User | null {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}
