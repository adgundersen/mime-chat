// shared
import { ref } from "vue";

export const ready = ref(false);
export const account = ref();

export const setAccount: IpcListenerCallback<string | null> = (payload) => {
    payload ? account.value = payload : clearAccount();
    showRender();
};

export const clearAccount = () => {
    console.log("Clearing account");
    account.value = null;
}

const showRender = () => {
    ready.value = true;
}

export default {
    ready,
    account,
    setAccount,
    clearAccount
};
