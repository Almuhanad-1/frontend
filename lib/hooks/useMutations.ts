import { useMutation } from "@tanstack/react-query";
import { api } from "../api";

interface SubscriptionData {
  email: string;
  name?: string;
  type?: string;
}

interface BookingData {
  name: string;
  email: string;
  company?: string;
  message?: string;
}

export function useSubscribeMutation() {
  return useMutation({
    mutationFn: (data: SubscriptionData) => api.post("/subscribe", data),
  });
}

export function useBookingMutation() {
  return useMutation({
    mutationFn: (data: BookingData) => api.post("/booking", data),
  });
}
