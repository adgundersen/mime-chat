import { ref } from "vue";
import { Profile } from "@/types";


const profile = ref();

export const useProfile = () => {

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
