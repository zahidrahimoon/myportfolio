import { TEAM_ENDPOINTS } from './endpoints';
import axiosInstance from "../api"; // Your configured axios instance

export interface TeamMember {
  id: string;
  name: string;
  role: 'Measurement' | 'Fitting';
  phone: string;
  createdAt: string;
}

export interface TeamResponse {
  data: TeamMember[];
  meta: {
    total: number;
    page: number;
    limit: number;
  };
}

export const teamService = {
  getTeamMembers: async (params?: any) => {
    const response = await axiosInstance.get(TEAM_ENDPOINTS.LIST, { params });
    return response.data;
  },

  createTeamMember: async (data: Partial<TeamMember>) => {
    const response = await axiosInstance.post(TEAM_ENDPOINTS.CREATE, data);
    return response.data;
  },

  updateTeamMember: async (id: string, data: Partial<TeamMember>) => {
    const response = await axiosInstance.put(`${TEAM_ENDPOINTS.UPDATE}/${id}`, data);
    return response.data;
  },

  deleteTeamMember: async (id: string) => {
    const response = await axiosInstance.delete(`${TEAM_ENDPOINTS.DELETE}/${id}`);
    return response.data;
  },
}; 