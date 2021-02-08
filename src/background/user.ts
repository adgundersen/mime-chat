
const authUser = (event: any, arg: any) => {
    let reply;
    reply = {
        id: "2",
        email: "hernandeze@xavier.edu",
        firstName: "Enrique",
        lastName: "Hernandez",
        access_token: "test-token"
    }
    if (arg === ['undefined']) {
        reply = new Error('AUTH-FAILED');
    }
    event.reply('auth-user-reply', reply)
}

ipcMain.on('auth-user', authUser);

const authLogin = (event: any, arg: any) => {
    console.log(arg)
    event.reply('auth-login-reply', true)
}
