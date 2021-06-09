
"use strict";

import useAccountListeners from "./account";
import useSessionListeners from "./session";
// import useAudioListeners from "./audio";


export default function useIpc(): void {

    useAccountListeners();

    useSessionListeners();

    // useAudioListeners();

}
