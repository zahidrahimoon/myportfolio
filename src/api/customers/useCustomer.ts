import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as customerApi from "@/api/customers/service";

export default function useCustomerApi() {
  const queryClient = useQueryClient();

  const useCustomers = () =>
    useQuery({
      queryKey: ["customers"],
      queryFn: customerApi.fetchCustomers,
    });

  const useCustomerById = (id: string | number) =>
    useQuery({
      queryKey: ["customers", id],
      queryFn: () => customerApi.fetchCustomerById(id),
      enabled: !!id,
    });

  const createCustomer = useMutation({
    mutationFn: customerApi.createCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
  });

  const updateCustomer = useMutation({
    mutationFn: ({ id, data }: { id: string | number; data: any }) =>
      customerApi.updateCustomer(id, data),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      queryClient.invalidateQueries({ queryKey: ["customers", variables.id] });
    },
  });

  const deleteCustomer = useMutation({
    mutationFn: customerApi.deleteCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
  });

  return {
    useCustomers,
    useCustomerById,
    createCustomer,
    updateCustomer,
    deleteCustomer,
  };
};
