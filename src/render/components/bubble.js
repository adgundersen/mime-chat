const Bubble =
{
    props: ["modifier", "text", "child"],

    template: `
        <div :class="'bubble ' + modifier + '-bubble ' + modifier +'-'+ child">
            {{ text }}
        </div> `
};

export default Bubble;


// <div v-show="!seen" class="bubble-notify"></div>


