
import { useHttp } from "@/composables/http";
import axios from "axios";

const { post } = useHttp();

export const usrPwdAuth = async (email: string, password: string) => {

  try {
    return await post('/account/login', { email, password })

  } catch (e) {
    return null;
  }

}

export const tokenAuth = async (cid: string, token: string) => {

  try {
    return await axios({
      url: "http://127.0.0.1:3000/api/account/profile",
      headers: {
          Cookie: `jwt=${token}`
      },
      method: 'GET',
      data: {
        cid,
      }
    })

  } catch (e) {
    return null;
  }

}