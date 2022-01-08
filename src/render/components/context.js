
const Context = 
{
    props: ["modifier", "context", "avatar", "id"],

    setup(props) {
        const playback = Vue.ref(false);

        Vue.onMounted(() => {
            window.mainApi.on("playback", (id, status) => {
                if (id === props.id) {
                    playback.value = status;
                }
            });
        });

        return { playback };
    },

    template: `
        <span :class="'context ' + modifier + '-context'">

            <div 
                v-show="avatar"
                class="context-avatar"
                :class="{ audio: playback }"
            >    

                <img :src="'data:image/png;base64,' + avatar" />

            </div>

            {{ context }}

        </span> `
}

export default Context;
