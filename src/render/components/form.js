const debounce = (fn, delay) => {

    let timeoutId;

    const wrapper = (...args) => {

        if (timeoutId) {
            clearTimeout(timeoutId);
        }

        timeoutId = setTimeout(() => {
            fn(...args);
        }, delay);

    }

    return wrapper;
}



const SmartForm =
{
    props: ["fields", "channel", "modifier"],

    setup(props)
    {
        let logsEl;

        const submit = debounce(async (data) => {

            let object = {};
            data.forEach(function(value, key){
                object[key] = value;
            });

            const err = await window.mainApi.invoke(props.channel, object)

            if (err) {
                logsEl.innerText = err;
                logsEl.style.color = "red";
                return;
            }

            logsEl.style.color = "green";
            logsEl.innerText = props.modifier;

        }, 2000);

        Vue.onMounted(() => {

            const el = document.getElementById("smart-form");

            logsEl = el.querySelector(".smart-form-logs");

            logsEl.innerText = props.modifier;

            el.addEventListener("input", () => { 
                submit(new FormData(el)) 
            });

        });
    },

    template: `
        <form id="smart-form" class="smart-form">

            <div v-for="field in fields" style="display:flex">

                <input type="text" class="text-field"
                    :name="field.name"
                    :value="field.value"
                    :placeholder="field.placeholder"
                />

            </div>

            <div class="smart-form-logs"></div>

        </form>`
}

export default SmartForm;
