
import { ipcMain, IpcMainInvokeEvent } from "electron";

export class IpcHandler<InputType, ReturnType> implements IIpcHandler<InputType, ReturnType> {

  readonly channel: string;

  readonly _handlerCallback: IpcHandlerCallback<InputType, ReturnType>;

  constructor(options: {
      channel: string;
      handlerCallback: IpcHandlerCallback<InputType, ReturnType>;
  }) {
    this.channel = options.channel;
    this._handlerCallback = options.handlerCallback;
  }

  handle() {
      console.log(`[IPC] INIT:${this.channel}`);
      this.remove();
      ipcMain.handle(this.channel, this._onInvoke);
  }

  remove() {
      ipcMain.removeHandler(this.channel);
  }

  private _onInvoke = (_e: IpcMainInvokeEvent, payload?: string | null): Promise<Error | ReturnType> => {

      return new Promise(async (resolve, reject) => {

          console.log(`[IPC] Handle:${this.channel}`);

          try {

              const params = payload ? JSON.parse(payload) : null;

              const res = await this._handlerCallback(params);

              resolve(res as unknown as ReturnType);

          } catch(e) {
              console.log(`[IPC] Error:${this.channel}`);
              reject(e);
          }
      });
  }

}






