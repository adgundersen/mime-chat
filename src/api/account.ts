
import { useHttp } from "@/composables/http";
import axios from "axios";
import {config} from "@/config";

const { post } = useHttp();

export const postAuth = async (token: string) => (
    await axios({
        url: config.BUSINESS_URL + config.BUSINESS_PREFIX + '/account/authenticate',
        headers: {
            Cookie: `jwt=${token}`
        },
        method: 'POST',
    })
).data;


export const postLogin = async (email: string, password: string) => (
    await post('/account/login', { email, password })
).data;


export const postLogout =
    async (): Promise<null | Error> => (await post('/account/logout'));






