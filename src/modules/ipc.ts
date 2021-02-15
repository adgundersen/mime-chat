import { ref, computed } from 'vue'

export const useIpc = (endpoint: string) => {
    const data = ref();
    const error = ref();

    const errorMessage = computed(() => {
        console.log('ERROR', error.value);
        if (error.value) {
            return error.value.message
        }
    })

    const invoke = async (payload: any) => {
        error.value = undefined;
        try {
            const res = await window.ipcRenderer.invoke(endpoint, payload);
            return data.value = res;
        } catch (e) {
            error.value = e;
            throw e;
        }

        // return window.ipcRenderer.invoke(endpoint, payload).then(res => {
        //     data.value = res;
        // }).catch(e => {
        //     error.value = e;
        //     throw e;
        // })
    }

    const post = (payload: any) => {
        window.postMessage({
            endpoint: endpoint,
            content: payload
        }, '*')
    };

    return {
        data,
        error,
        errorMessage,
        invoke,
        post
    }
}
