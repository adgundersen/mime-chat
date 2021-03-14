// import { RenderMessage, ClientMessage } from "@/types/message/index";
import { v4 as uuidv4 } from 'uuid';

interface RenderParams {
  text: string;
  audio: boolean | string;
  context: string;
  modifier: string;
}

function getTimeStamp(): number {  
  const currentdate = new Date();
  return currentdate.getTime();
}

// Create a RenderMessage object.
export const renderMessage = (params: RenderParams): RenderMessage => (
  {
    content: {
        text: params.text,
        audio: params.audio
    },
    context: params.context,
    modifier: params.modifier,
    time: getTimeStamp(),
    uid: uuidv4(),
    isChild: "none"
  }
)

export const clientMessage = (text: string, audio: string | boolean, uid: string): ClientMessage => (
  {
    audio,
    text,
    uid
  }
)