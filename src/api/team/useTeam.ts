import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { teamService, TeamMember } from './service';

export const useTeam = () => {
  const queryClient = useQueryClient();

  const getTeamMembers = (params?: any) => {
    return useQuery({
      queryKey: ['team-members', params],
      queryFn: () => teamService.getTeamMembers(params),
    });
  };

  const createTeamMember = () => {
    return useMutation({
      mutationFn: (data: Partial<TeamMember>) => teamService.createTeamMember(data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['team-members'] });
      },
    });
  };

  const updateTeamMember = () => {
    return useMutation({
      mutationFn: ({ id, data }: { id: string; data: Partial<TeamMember> }) =>
        teamService.updateTeamMember(id, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['team-members'] });
      },
    });
  };

  const deleteTeamMember = () => {
    return useMutation({
      mutationFn: (id: string) => teamService.deleteTeamMember(id),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['team-members'] });
      },
    });
  };

  return {
    getTeamMembers,
    createTeamMember,
    updateTeamMember,
    deleteTeamMember,
  };
}; 