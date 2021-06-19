const Store = require('electron-store');

const schema = {
	key: {
		type: 'string',
	},
};

const store = new Store({
    schema,
    encryptionKey: "super user test"
});

export const getToken = (): string | undefined => (store.get("token"));

export const clearToken = (): void => (store.delete("token"));

export const setToken = (token: string): void => (store.set('token', token));

