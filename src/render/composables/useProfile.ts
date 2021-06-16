import { ref } from "vue";

const profile = ref();

export const useProfile = () => {

    const setProfile = (payload: Profile) => {
        profile.value = payload;
        /* emit event to app.vue */
        window.postMessage(profile, 'profile');
    }

    const clearProfile = () => {
        profile.value = null;
    }

    return {
        setProfile,
        clearProfile,
        profile
    }

}
