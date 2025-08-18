import { useState } from "react";
import ChatBtn from "./chat-btn/ChatBtn";
import Modal from "./modal/Modal";
import ChatContainer from "./chat-container/ChatContainer";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {!isOpen ? <ChatBtn onClick={() => setIsOpen(true)} /> : null}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <ChatContainer />
      </Modal>
    </>
  );
}

export default ChatBot;