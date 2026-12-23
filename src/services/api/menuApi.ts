// import axiosInstance from "./axiosInstance";

// export interface MenuItem {
//   menu_id?: number;
//   name: string;
//   description: string;
//   price: number;
//   type: string;
//   photo?: string;
// }

// // Assumed endpoints and response shape ({ data }). Change them here to match your backend.
// export const menuApi = {
//   list: async () => (await axiosInstance.get<{ data: MenuItem[] }>("/menu")).data.data,
//   save: (item: MenuItem) =>
//     item.menu_id ? axiosInstance.put(`/menu/${item.menu_id}`, item) : axiosInstance.post("/menu", item),
//   remove: (id: number) => axiosInstance.delete(`/menu/${id}`),
// };


import seed from "../../data/menu.json";
import { localStore } from "./localStore";

export interface MenuItem {
  menu_id?: number;
  name: string;
  description: string;
  price: number;
  type: string;
  photo?: string;
}

export const menuApi = localStore<MenuItem>("mock_menu", seed, "menu_id");
