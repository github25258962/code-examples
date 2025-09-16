import axios from "axios";

import { API_BASE_URL, axiosConfig } from "../helpers/Api";

export class UserApiService {
  static async deleteAccount() {
    await axios.post(API_BASE_URL + "v1/users/current/delete/", axiosConfig);
  }
}
