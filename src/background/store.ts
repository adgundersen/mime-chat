
const Store = require('electron-store');

const schema = {
	key: {
		type: 'string',
	},
    crimataId: {
        type: 'string'
    }
};

export const store = new Store({
    schema,
    encryptionKey: "super user test"
});
