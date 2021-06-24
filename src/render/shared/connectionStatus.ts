// shared
import { ref } from "vue";

export const status = ref("");

export const setConnectionStatus: IpcListenerCallback<string> = (payload) => {
    status.value = payload;
};

export default {
    status
};
