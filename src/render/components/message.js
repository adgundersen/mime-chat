import Bubble from "./bubble.js";
import Context from "./context.js";

const Message = 
{
    components: {
        Bubble,
        Context
    },

    props: ["modifier", "content", "context", "avatar", "audio", "id"],

    setup(props)
    {
        Vue.onMounted(() => {

            const messengerEl = document.getElementById("messenger");

            if (messengerEl) {
                messengerEl.dispatchEvent(new CustomEvent('adjust-scroll'));
            }

        });

        return { calcChild };
    },

    template: `
        <div :id="id" :class="'message ' + modifier + '-message'">

            <Bubble
                v-for="(text, index) in content"
                :modifier="modifier"
                :text="text"
                :child="calcChild(index, content.length)"
            />

            <Context
                :modifier="modifier"
                :context="context"
                :avatar="avatar"
                :audio="audio"
                :id="id"
            />

        </div> `
}

function calcChild(index, len)
{
  if (len === 1)
  {
    return "none-child";
  } 
  else if (index === 0) 
  {
    return "first-child";
  } 
  else if (index === len - 1) 
  {
    return "last-child";
  } 
  else 
  {
    return "middle-child";
  }
}

export default Message;