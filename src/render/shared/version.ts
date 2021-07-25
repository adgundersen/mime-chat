// shared
import { ref } from "vue";

export const version = ref();

export const setVersion: IpcListenerCallback<Profile | null> = (payload) => {
    version.value = payload;
};

export default {
    setVersion
}