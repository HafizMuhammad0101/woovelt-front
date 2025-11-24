import BaseRequestService from "./baseRequest.service";

// const API_URL = 'http://localhost:3001';
const API_URL = 'https://woovelt-be.onrender.com';

interface PaymentOptionData {
  payInMethod: string;
  payoutMethod: string;
  sourceCurrency: string;
  targetCurrency: string;
  exchangeRate?: number;
  providerFee?: number;
  payInFee?: number;
  payoutFee?: number;
  totalFee?: number;
  estimatedDeliveryTime?: string;
}

interface CreateProviderData {
  name: string;
  link?: string;
  features?: string[];
  founded_in?: number | null;
  monthly_volume?: string | null;
  paymentOptions?: PaymentOptionData[];
}

interface UpdateProviderData {
  name?: string;
  link?: string;
  features?: string[];
  founded_in?: number | null;
  monthly_volume?: string | null;
}

class ProvidersService extends BaseRequestService {
  /**
   * Create a new provider
   * POST /api/providers-v2
   */
  async createProvider(data: CreateProviderData) {
    return this.post(`${API_URL}/api/providers-v2`, data);
  }

  /**
   * Get all providers
   * GET /api/providers-v2?includePaymentOptions=true
   */
  async getAllProviders(includePaymentOptions: boolean = true) {
    const queryParam = includePaymentOptions ? '?includePaymentOptions=true' : '';
    return this.get(`${API_URL}/api/providers-v2${queryParam}`);
  }

  /**
   * Get provider by ID
   * GET /api/providers-v2/:id?includePaymentOptions=true
   */
  async getProviderById(id: string | number, includePaymentOptions: boolean = true) {
    const queryParam = includePaymentOptions ? '?includePaymentOptions=true' : '';
    return this.get(`${API_URL}/api/providers-v2/${id}${queryParam}`);
  }

  /**
   * Update provider
   * PUT /api/providers-v2/:id
   */
  async updateProvider(id: string | number, data: UpdateProviderData) {
    return this.put(`${API_URL}/api/providers-v2/${id}`, data);
  }

  /**
   * Delete provider
   * DELETE /api/providers-v2/:id
   */
  async deleteProvider(id: string | number) {
    return this.delete(`${API_URL}/api/providers-v2/${id}`);
  }

  /**
   * Add payment option to provider
   * POST /api/providers-v2/:id/payment-options
   */
  async addPaymentOption(providerId: string | number, data: PaymentOptionData) {
    return this.post(`${API_URL}/api/providers-v2/${providerId}/payment-options`, data);
  }

  /**
   * Update payment option
   * PUT /api/providers-v2/:id/payment-options/:paymentOptionId
   */
  async updatePaymentOption(
    providerId: string | number,
    paymentOptionId: string | number,
    data: Partial<PaymentOptionData>
  ) {
    return this.put(`${API_URL}/api/providers-v2/${providerId}/payment-options/${paymentOptionId}`, data);
  }

  /**
   * Delete payment option
   * DELETE /api/providers-v2/:id/payment-options/:paymentOptionId
   */
  async deletePaymentOption(providerId: string | number, paymentOptionId: string | number) {
    return this.delete(`${API_URL}/api/providers-v2/${providerId}/payment-options/${paymentOptionId}`);
  }

  /**
   * Increment link count for a provider
   * POST /api/providers-v2/:id/increment-link-count
   */
  async incrementLinkCount(id: string | number) {
    return this.post(`${API_URL}/api/providers-v2/${id}/increment-link-count`, {});
  }
}

export default new ProvidersService();

