const Store = require('electron-store');

const schema = {
	token: {
		type: 'string',
	},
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
export const setWindowOpen = (state: boolean): void => {
    store.set("window.isOpen", state);
}

export const getWindowOpen = (): boolean | undefined => {
    return store.get("window.isOpen");
}

export const setWindowFocus = (state: boolean): void => {
    store.set("window.isFocused", state);
}

export const getWindowFocus = (): boolean | undefined => {
    return store.get("window.isFocused");
}


/*
 * Icon state management
* */
export const setIconState = (state: string): void => {
    store.set("iconStatus", state);
}

export const getIconState = (): string | undefined => {
    return store.get("iconStatus");
}
