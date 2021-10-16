
const WS =
{
    setup() 
    {
        const status = Vue.ref();

        Vue.onMounted(() => {

            window.mainApi.on("ws-status", (val) => {
                status.value = val;
                console.log(status.value);
            });

        }); 

        return { status }
    },

    template: `
        <div id="ws">

            <img id="ws-logo" src="./assets/connectLogo.svg"
                :class="{ move: status }"
            >

            <div id="ws-dots"
                :class="{ move: status }"
            >
                <div class="ws-dot"></div>
            </div>

        </div> `
}

export default WS;