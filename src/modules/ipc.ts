import { ref, computed } from 'vue'

export const useIpc = (endpoint: string) => {
    const data = ref();
    const loading = ref(false);
    const error = ref();
    const listener = ref(false);

    const errorMessage = computed(() => {
        console.log('ERROR', error.value);
        if (error.value) {
            return error.value.message
        }
    })

    const invoke = (payload: any) => {
        loading.value = true;
        error.value = undefined;

        return window.ipcRenderer.invoke(endpoint, payload).then(res => {
            data.value = res;
        }).catch(e => {
            error.value = e;
            throw e;
        }).finally(() => {
            loading.value = false;
        })
    }

    const send = (payload?: Record<string, any>, callback?: (arg: any) => void) => {
        loading.value = true;
        error.value = undefined;

        window.ipcRenderer.on(endpoint + '-reply', (event: any, arg: any | Error) => {
            if (arg instanceof Error) {
                error.value = arg;
                throw arg;
            } else {
                data.value = arg;
                loading.value = false;
            }
        });
        window.ipcRenderer.send(endpoint, payload);
    };

    const onEvent = (callback: (event: any, arg: any) => void) => {
        listener.value = true;
        window.ipcRenderer.on(endpoint, callback);
    };

    const post = (payload?: Record<string, any>) => {
        window.postMessage({
            myTypeField: endpoint,
            message: payload
        }, '*')
    };

    return {
        loading,
        data,
        error,
        errorMessage,
        send,
        invoke
    }
}
