const Store = require('electron-store');

const schema = {
	token: {
		type: 'string',
	},
};

export const store = new Store({
    schema,
    encryptionKey: "super user test"
});