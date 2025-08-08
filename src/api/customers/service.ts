import axiosInstance from "../api"; // Your configured axios instance
import { CUSTOMER_ENDPOINTS } from "./endpoints";

export const fetchCustomers = async () => {
  const response = await axiosInstance.get(CUSTOMER_ENDPOINTS.BASE);
  return response.data;
};

export const fetchCustomerById = async (id: string | number) => {
  const response = await axiosInstance.get(CUSTOMER_ENDPOINTS.BY_ID(id));
  return response.data;
};

export const createCustomer = async (data: any) => {
  const response = await axiosInstance.post(CUSTOMER_ENDPOINTS.BASE, data);
  return response.data;
};

export const updateCustomer = async (id: string | number, data: any) => {
  const response = await axiosInstance.put(CUSTOMER_ENDPOINTS.BY_ID(id), data);
  return response.data;
};

export const deleteCustomer = async (id: string | number) => {
  const response = await axiosInstance.delete(CUSTOMER_ENDPOINTS.BY_ID(id));
  return response.data;
};
