import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

// Hook to register a user wallet with our backend
export function useRegisterWallet() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (walletAddress: string) => {
      const res = await fetch(api.users.create.path, {
        method: api.users.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ walletAddress }),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          // It's normal for unique constraint to fail if already registered
          // We can silently ignore or handle specifically if needed
          return null;
        }
        throw new Error("Failed to register user");
      }
      return api.users.create.responses[200].parse(await res.json());
    },
  });
}
