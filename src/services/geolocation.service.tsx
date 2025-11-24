import BaseRequestService from "./baseRequest.service";

// const API_URL = 'http://localhost:3001';
const API_URL = 'https://woovelt-be.onrender.com';

interface GeolocationData {
  country_code: string;
  country_name: string;
  currency?: string;
}

class GeolocationService extends BaseRequestService {

  async getUserLocation(): Promise<GeolocationData | null> {
    try {
      const response = await this.get(`${API_URL}/api/geolocation`, {}, {
        errorsRedirect: false
      });
      
      // Backend returns { success: true, data: { country_code, country_name, currency } }
      if (response && response.success && response.data) {
        return response.data;
      }
      
      return null;
    } catch (error) {
      console.error('Error fetching user location:', error);
      return null;
    }
  }
}

export default new GeolocationService();

