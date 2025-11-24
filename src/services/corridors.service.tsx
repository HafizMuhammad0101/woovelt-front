import BaseRequestService from "./baseRequest.service";

// const API_URL = 'http://localhost:3001';
const API_URL = 'https://woovelt-be.onrender.com';

class CorridorsService extends BaseRequestService {

    async getAllCorridors() {
        return this.get(`${API_URL}/api/corridors`);
    }

    async getCorridorById(id: string) {
        return this.get(`${API_URL}/api/corridors/${id}`);
    }

    async getCorridorByKey(key: string) {
        return this.get(`${API_URL}/api/corridors/key/${key}`);
    }

    async createCorridor(corridor: any) {
        return this.post(`${API_URL}/api/corridors`, corridor);
    }

    async updateCorridor(id: string, corridor: any) {
        return this.put(`${API_URL}/api/corridors/${id}`, corridor);
    }

    async deleteCorridor(id: string) {
        return this.delete(`${API_URL}/api/corridors/${id}`);
    }
}

export default new CorridorsService();