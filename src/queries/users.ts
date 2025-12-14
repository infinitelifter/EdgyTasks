import { useQuery } from '@tanstack/react-query';
import { getUsers } from '../api/users';

export const userKeys = {
  all: ['users'] as const,
};

export const useUsersQuery = () => {
  return useQuery({
    queryKey: userKeys.all,
    queryFn: getUsers,
    staleTime: 60_000,
  });
};
