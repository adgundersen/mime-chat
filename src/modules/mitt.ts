import { inject } from "vue";
import { Emitter } from "mitt";

// Frontend emitter

type Mitt = Emitter;

let emitter: Mitt;

export default function useMitt() {

    const emitterInject: Mitt | undefined = inject("mitt");
    if (emitterInject) {
      emitter = emitterInject;
    }
    return {
        emitter
    }
}