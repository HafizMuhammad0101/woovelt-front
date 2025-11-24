// import BaseRequestService from "./baseRequest.service";
// import { getAuthHeader } from "@/utils/utils";

// const ApiUrl = import.meta.env.VITE_API_URL;
// const API_URL = `${ApiUrl}`;

// class AuthService extends BaseRequestService {

//   loginUser(data: any) {
//     return this.post(`${API_URL}/auth/login`, data);
//   }

//   // Nylas authentication endpoints
//   getNylasAuthUrl(email: string, provider: string = 'google') {
//     return this.get(`${API_URL}/nylas/auth-url?email=${email}&provider=${provider}`);
//   }

//   checkNylasConnection() {
//     return this.get(`${API_URL}/nylas/connection-status`, {
//       headers: getAuthHeader(),
//     });
//   }

//   disconnectNylas() {
//     return this.post(`${API_URL}/nylas/disconnect`, {}, {
//       headers: getAuthHeader(),
//     });
//   }

//   getUsers() {
//     return this.get(`${API_URL}/getUsers`, {
//       headers: getAuthHeader(),
//     });
//   }
//   createUser(data: any) {
//     return this.post(`${API_URL}/register`, data, {
//       headers: getAuthHeader(),
//     });
//   }
//   updateUser(id: any, data: any) {
//     return this.put(`${API_URL}/updateUser/${id}`, data, {
//       headers: getAuthHeader(),
//     });
//   }
//   deleteUser(id: any) {
//     return this.delete(`${API_URL}/deleteUser/${id}`, {
//       headers: getAuthHeader(),
//     });
//   }
  
//   logoutUser() {
//     return this.get(`${API_URL}/auth/logout`, {
//       headers: getAuthHeader(),
//     });
//   }

//   changePassword(data: any) {
//     return this.patch(`${API_URL}/auth/change-password`, data, {
//       headers: getAuthHeader(),
//     });
//   }

//     updateUserProfile(data: any) {
//     return this.put(`${API_URL}/user/update-profile-user`, data, {
//       headers: getAuthHeader(),
//     });
//   }
//   getProfileUser() {
//     return this.get(`${API_URL}/user/get-profile-user`, {
//       headers: getAuthHeader(),
//     });
//   }

//   deleteAccount() {
//     return this.delete(`${API_URL}/user/delete-personal-account`, {
//       headers: getAuthHeader(),
//     });
//   }
// }

// export default new AuthService();
