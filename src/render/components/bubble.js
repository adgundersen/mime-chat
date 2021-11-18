const Bubble =
{
    props: ["modifier", "text", "child"],

    setup(props)
    {
        Vue.onMounted(() => {

            const messengerEl = document.getElementById("messenger");

            if (messengerEl) {
                messengerEl.dispatchEvent(new CustomEvent('adjust-scroll'));
            }

        });
    },

    template: `
        <div :class="'bubble ' + modifier + '-bubble ' + modifier +'-'+ child">
            {{ text }}
        </div> `
};

export default Bubble;


// <div v-show="!seen" class="bubble-notify"></div>


