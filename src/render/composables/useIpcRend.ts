
import { IpcRendererEvent } from "electron";

export class IpcRendererListener<InputParam> implements IIpcListener<InputParam> {

  readonly channel: string;

  readonly _listenerCallback: IpcListenerCallback<InputParam>;

  constructor(options: {
      channel: string;
      listenerCallback: IpcListenerCallback<InputParam>;
  }) {
    this.channel = options.channel;
    this._listenerCallback = options.listenerCallback;
  }

  listen() {
      this.remove();
      window.ipcRenderer.on(this.channel, this._onPost);
  }

  remove() {
      window.ipcRenderer.removeAllListeners(this.channel);
  }

  private _onPost = (_e: IpcRendererEvent, payload: IpcEmitPayload<InputParam>): void => {
      console.log(`[IPC] Post: ${this.channel}`);
      this._listenerCallback(payload.message);
  }

}


export default function useIpcRenderer () {

    const invoke = async (endpoint: string, payload: any) => {
        try {
            const res = await window.ipcRenderer.invoke(endpoint, payload);
            return res;
        } catch (e) {
            throw e;
        }
    }

    const post = (endpoint: string, payload: any) => {
        window.ipcRenderer.send(endpoint, payload);
    };

    return {
        invoke,
        post,
    }
}
