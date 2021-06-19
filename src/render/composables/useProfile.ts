import { ref } from "vue";

const profile = ref();

const authComplete = ref(false);

const useProfile = () => {

    const setProfile: IpcListenerCallback<Profile | null> = (payload) => {
        payload ? profile.value = payload : clearProfile();
        showRender();
    }

    const clearProfile = () => {
        profile.value = null;
    }

    const showRender = () => {
        authComplete.value = true;
    }


    return {
        setProfile,
        clearProfile,
        profile,
        showRender,
        authComplete,
    }

}

export default  useProfile;
