
export const parseAuthRes = (authRes: any) => {
    const token = authRes.headers['set-cookie'][0].split(";")[0].split("=")[1] as string;
    const profile = authRes.data as Profile;
    return {
        token,
        profile
    }
};




