import { RenderMessage, ClientMessage } from "@/types/message/index";

export const renderMessage = (text: string, audio: string | boolean, modifier: string, uid: string): RenderMessage => (
  {
    content: {
        audio,
        text
    },
    context: "",
    modifier,
    uid
  }
)

export const clientMessage = (text: string, audio: string | boolean, uid: string): ClientMessage => (
  {
    audio,
    text,
    uid
  }
)