import Splash from "./splash.js";
import Messenger from "./messenger.js";
import Login from "./login.js";
import Header from "./header.js";

const account = Vue.ref(null);

const App =
{
    components: {
        Splash,
        Messenger,
        Login,
        Header
    },

    setup()
    {
        return { account };
    },

    template: `
        <main id="app" v-if="account !== null">

            <Header />

            <Messenger v-if="account"/>
            <Login v-else />

        </main>

        <Splash v-else />`
}

window.mainApi.on("set-account", (account_) => {
    console.log("setting-account");
    account.value = account_;
});

export default App;
export { account };

// Is called when window is about to close or reload
window.onbeforeunload = () => console.log("beforeUnload");