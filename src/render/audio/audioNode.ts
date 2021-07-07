
// MyWorkletNode.js
export default class MyWorkletNode extends AudioWorkletNode {
   constructor(context) {
    super(context, '-processor')
    console.log(this.channelCount)
  }
}

