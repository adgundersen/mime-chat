// eslint-disable-next-line @typescript-eslint/no-var-requires
const portAudio = require('naudiodon');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { Writable } = require('stream');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { StringDecoder } = require('string_decoder');
import { ipcMain } from "electron";

interface RecorderI {
  stop(): string;
  pause(): void;
}

type inputOptions = {
    channelCount: number;
    sampleFormat: number;
    sampleRate: number;
    deviceId: number;
    closeOnError: boolean;
}

class StringWritable extends Writable {

  constructor(options: {
    defaultEncoding: string;
  }) {
    super(options);
    this._decoder = new StringDecoder(options && options.defaultEncoding);
    this.data = '';
  }

   _write(chunk: Buffer, encoding: string, callback: (error? : Error) => void) {
     if (encoding === 'buffer') {
       chunk = this._decoder.write(chunk);
     }
     this.data += chunk;
     console.log('writing');
     callback();
   }

   _final(callback: (error? : Error) => void) {
     console.log('yayayay');
     this.data += this._decoder.end();
     callback();
   }
}

export class Recorder implements RecorderI {

  private ia: any;
  private micWritable: StringWritable;
  private recorderOptions: inputOptions;

  constructor(options: inputOptions, encoding: string) {
    this.recorderOptions = options;
    this.micWritable = new StringWritable({
        defaultEncoding: encoding
    });
    try {
        this.restart();
        ipcMain.on('update-recorder', this._update);
    } catch(e) {
        console.log('MEGA ERROR!');
    }
  }

  restart() {
    this.ia = new portAudio.AudioIO({
      inOptions: this.recorderOptions
    });
    this._start();
  }

  pause(): void {
     this.ia.pause();
  }

  resume(){
      this.ia.resume();
  }

  getData(): string {
    return this.micWritable.data;
  }

  stop(): string {
    this.ia.quit();
    return this.getData();
  }

  private _start(): void {
    this.ia.pipe(this.micWritable);
    this.ia.start();
    this.pause();
  }

  private _update = (Event: any, record: boolean) => {
      if (record) {
          // check for stream status
          console.log('recording')
          this.resume();
          // this.ia.pipe(this.micWritable);
      } else {
          console.log('stop recording')
          // unpipe
          this.ia.unpipe(this.micWritable);

          // stop stream
          this.ia.quit();
          this.ia = null;

          // get stream data
          this.micWritable.on('finish', () => {
              console.log('finished writing data');
          })
          this.restart();
      }
  }
}
