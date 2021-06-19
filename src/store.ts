const Store = require('electron-store');

const schema = {
	token: {
		type: 'string',
	},
    profile: {}
};

const store = new Store({
    schema,
    encryptionKey: "super user test"
});

export const getToken = (): string | undefined => (store.get("token"));

export const clearToken = (): void => (store.delete("token"));

export const setToken = (token: string): void => (store.set('token', token));

export const setProfile = (profile: Profile): Profile => (store.set('profile', profile));

export const getProfile = (): Profile => (store.get('profile'));

export const clearProfile = (): void => (store.delete('profile'));

export const clearStore = (): void => {
    clearToken();
    clearProfile();
}

