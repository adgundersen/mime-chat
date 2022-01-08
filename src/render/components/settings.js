
const Settings = 
{
    setup() {
        const active = Vue.ref(false);

        window.addEventListener("keydown", (e) => {
            console.log("toggle settings");
        })

        const logout = async () => {
            await window.mainApi.send("logout");
        }

      return { active, logout };
    },

    template: `
        <div v-if="active" id="settings" >

            <button class="settings-logout-button button" @click="logout">
                Logout
            </button>

        </div>`
}

export default Settings;