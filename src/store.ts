const Store = require('electron-store');

const schema = {
	token: {
		type: 'string',
	}
};

const store = new Store({
    schema,
    encryptionKey: "super user test"
});

export const setToken = (token: string): void => {
    store.set("token", token);
} 

export const getToken = (): string | undefined => {
    return store.get("token");
}

export const clearToken = (): void => {
    store.delete("token");
}