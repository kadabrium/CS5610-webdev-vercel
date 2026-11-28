import axios from "axios";

import { HTTP_SERVER } from "@/lib/httpServer";
const USERS_API = `${HTTP_SERVER}/api/users`;
const axiosWithCredentials = axios.create({ withCredentials: true });

export type Credentials = {
  username: string; password: string
};

export const reqListAllUsers = async() => {
  const response = await axiosWithCredentials.get(
    `${USERS_API}`,
  );
  return response.data;
}

export const signin = async (credentials: Credentials) => {
  const response = await axiosWithCredentials.post(
    `${USERS_API}/signin`,
    credentials,
  );
  return response.data;
};

export const signup = async (user: Credentials) => {
  const response = await axiosWithCredentials.post(
    `${USERS_API}/signup`,
    user,
  );
  return response.data;
};

export const signout = async () => {
  const response = await axiosWithCredentials.post(
    `${USERS_API}/signout`,
  );
  return response.data;
};

export const updateUser = async (user: { _id: string }) => {
  const response = await axiosWithCredentials.put(
    `${USERS_API}/${user._id}`,
    user,
  );
  return response.data;
};

export const profile = async () => {
  const response = await axiosWithCredentials.get(
    `${USERS_API}/profile`,
  );
  return response.data;
};