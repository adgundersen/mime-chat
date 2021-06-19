import { ref } from "vue";

const profile = ref();

const useProfile = () => {

    const setProfile = (payload: Profile) => {
        profile.value = payload;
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

export default  useProfile;
