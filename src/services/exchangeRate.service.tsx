import BaseRequestService from "./baseRequest.service";

// const API_URL = 'http://localhost:3001';
const API_URL = 'https://woovelt-be.onrender.com';

class ExchangeRateService extends BaseRequestService {
  
  fetchLiveExchangeRate(data: { sourceCurrency: string; targetCurrency: string; sourceAmount: number; }) {
    return this.post(`${API_URL}/api/wise/exchange-rates/live`, data);
  }

}

export default new ExchangeRateService();

