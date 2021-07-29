const Store = require('electron-store');

const schema = {
	token: {
		type: 'string',
	},
    window: {
        type: 'boolean'
    }
};

const store = new Store({
    schema,
    encryptionKey: "super user test"
});

/*
 * Token state management
* */
export const setToken = (token: string): void => {
    store.set("token", token);
}

export const getToken = (): string | undefined => {
    return store.get("token");
}

export const clearToken = (): void => {
    store.delete("token");
}

/*
 * Window state management
* */
export const setWindow = (state: boolean): void => {
    store.set("window", state);
}

export const getWindow = (): boolean | undefined => {
    return store.get("window");
}

export const clearWindow = (): void => {
    store.delete("window");
}
