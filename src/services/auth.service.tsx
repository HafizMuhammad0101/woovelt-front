import BaseRequestService from "./baseRequest.service";
import { authUtils } from "@/utils/auth";

// Use the same API URL pattern as other services
// const API_URL = 'http://localhost:3001';
const API_URL = 'https://woovelt-be.onrender.com';

interface LoginData {
  email: string;
  password: string;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: {
      user_id: string;
      name: string;
      email: string;
      role: string;
      createdAt: string;
      updatedAt: string;
    };
    token: string;
  };
  errors?: Record<string, string>;
}

interface UpdateProfileData {
  name: string;
}

interface UpdateProfileResponse {
  success: boolean;
  message: string;
  data?: {
    user_id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
    updatedAt: string;
  };
  errors?: Record<string, string>;
}

interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

interface ChangePasswordResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

class AuthService extends BaseRequestService {
  /**
   * Login user
   * POST /api/auth/login
   */
  async loginUser(data: LoginData): Promise<AuthResponse> {
    try {
      const response = await this.post(`${API_URL}/api/auth/login`, data);
      return response;
    } catch (error: any) {
      // Handle error response
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: error.message || 'Failed to login',
        errors: {},
      };
    }
  }

  /**
   * Sign up a new user
   * POST /api/auth/signup
   */
  async signupUser(data: SignupData): Promise<AuthResponse> {
    try {
      const response = await this.post(`${API_URL}/api/auth/signup`, data);
      return response;
    } catch (error: any) {
      // Handle error response
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: error.message || 'Failed to create account',
        errors: {},
      };
    }
  }

  /**
   * Update user profile (name)
   * PUT /api/auth/profile
   * Requires authentication
   */
  async updateProfile(data: UpdateProfileData): Promise<UpdateProfileResponse> {
    try {
      const authHeader = authUtils.getAuthHeader();
      const config = {
        headers: {
          ...authHeader,
        },
      };
      const response = await this.put(`${API_URL}/api/auth/profile`, data, config);
      return response;
    } catch (error: any) {
      // Handle error response
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: error.message || 'Failed to update profile',
        errors: {},
      };
    }
  }

  /**
   * Change user password
   * PUT /api/auth/password
   * Requires authentication
   */
  async changePassword(data: ChangePasswordData): Promise<ChangePasswordResponse> {
    try {
      const authHeader = authUtils.getAuthHeader();
      const config = {
        headers: {
          ...authHeader,
        },
      };
      const response = await this.put(`${API_URL}/api/auth/password`, data, config);
      return response;
    } catch (error: any) {
      // Handle error response - preserve status code for 401 (unauthorized) errors
      if (error.response) {
        const errorData = error.response.data || {};
        // Preserve the response status for proper error handling
        const errorWithStatus = {
          ...errorData,
          response: {
            status: error.response.status,
          },
        };
        throw errorWithStatus;
      }
      throw {
        success: false,
        message: error.message || 'Failed to change password',
        errors: {},
      };
    }
  }
}

const authServiceInstance = new AuthService();
export default authServiceInstance;

