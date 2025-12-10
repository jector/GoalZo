import apiClient from './api';

export default {
    async getAll() {
        const response = await apiClient.get('/habits');
        return response.data;
    },

    async getById(id) {
        const response = await apiClient.get(`/habits/${id}`);
        return response.data;
    },

    async add(habit) {
        const response = await apiClient.post('/habits', habit);
        return response.data;
    },

    async update(id, data) {
        const response = await apiClient.put(`/habits/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await apiClient.delete(`/habits/${id}`);
        return response.data;
    }
};
