
class AudioProcessor extends AudioWorkletProcessor {
  process (inputs, outputs, parameters) {
    console.log(inputs);
    console.log(outputs);
    console.log(parameters);
    return true
  }
}

registerProcessor('processor', AudioProcessor)

