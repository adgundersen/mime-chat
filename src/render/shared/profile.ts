// shared
import { ref } from "vue";

export const profile = ref();

export const authComplete = ref(false);

export const setProfile: IpcListenerCallback<Profile | null> = (payload) => {
    payload ? profile.value = payload : clearProfile();
    showRender();
};

export const clearProfile = () => {
    profile.value = null;
};

export const showRender = () => {
    authComplete.value = true;
};

export default {
    setProfile,
    clearProfile,
    profile,
    showRender,
    authComplete,
};
