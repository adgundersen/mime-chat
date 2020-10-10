interface Message {
  content: string;
  signature: string;
  outgoing: boolean;
  modifier: string;
  imgURL: string;
  id: string;
}
const Messages: Message[] = [
  {
    content:
      "I can be there at 5 pm tomorrow to greet you at a Chick file with my almond and chive salad.",
    signature: "Tommy McConville",
    outgoing: true,
    modifier: "sf",
    imgURL: "../assets/logo.png",
    id: "1"
  },
  {
    content: "Sounds good, see you Thursday.",
    signature: "Josie Wright",
    outgoing: false,
    modifier: "fr",
    imgURL: "@/assets/logo.png",
    id: "2"
  }
  // {
  //   content: "Hey Anna, did you get the paper done?",
  //   signature: "Tommy McConville",
  //   outgoing: false,
  //   modifier: "fr",
  //   imgURL: "@/assets/logo.png",
  //   id: "3"
  // },
  // {
  //   content: "Yes posting it online soon.",
  //   signature: "Tommy McConville",
  //   outgoing: true,
  //   modifier: "sf",
  //   imgURL: "../../assets/logo.png",
  //   id: "4"
  // },
  // {
  //   content: "Sweet, thanks!",
  //   signature: "Tommy McConville",
  //   outgoing: false,
  //   modifier: "fr",
  //   imgURL: "../../assets/logo.png",
  //   id: "5"
  // }
  // {
  //   content: "Hey do you know Enrique Hernandez?",
  //   signature: "Crimata AI",
  //   outgoing: false,
  //   modifier: "ai",
  //   imgURL: "../../assets/logo.png",
  //   id: "6"
  // }
];
export default Messages;
