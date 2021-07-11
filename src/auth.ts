export const parseAuthRes = (authRes: any) => {
    const token = authRes.headers['set-cookie'][0].split(";")[0].split("=")[1] as string;
    const crimataId = authRes.data as string;
    return {token, crimataId}
};