import React, { Suspense } from "react";
import ChatContent from "./_components/ChatContent";

// Main component with Suspense
const ChatPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ChatContent />
    </Suspense>
  );
};

export default ChatPage;
