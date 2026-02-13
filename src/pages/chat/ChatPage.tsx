import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Send, Video, Info, Smile, MessageCircle } from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ChatMessage } from '../../components/chat/ChatMessage';
import { ChatUserList } from '../../components/chat/ChatUserList';
import { VideoCall } from '../../components/ui/VideoCall';
import { useAuth } from '../../context/AuthContext';
import { Message, ChatConversation } from '../../types';
import { findUserById } from '../../data/users';
import {
  getMessagesBetweenUsers,
  sendMessage,
  getConversationsForUser
} from '../../data/messages';

export const ChatPage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const { user: currentUser } = useAuth();

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);

  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const chatPartner = userId ? findUserById(userId) : null;

  useEffect(() => {
    if (currentUser) {
      setConversations(getConversationsForUser(currentUser.id));
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser && userId) {
      setMessages(getMessagesBetweenUsers(currentUser.id, userId));
    }
  }, [currentUser, userId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newMessage.trim() || !currentUser || !userId) return;

    const message = sendMessage({
      senderId: currentUser.id,
      receiverId: userId,
      content: newMessage
    });

    setMessages([...messages, message]);
    setNewMessage('');
    setConversations(getConversationsForUser(currentUser.id));
  };

  if (!currentUser) return null;

  return (
    <div>
      {isVideoCallActive && (
        <VideoCall
          roomId={`chat-${userId}`}
          userId={currentUser.id}
          onEndCall={() => setIsVideoCallActive(false)}
        />
      )}

      <div className="flex h-[calc(100vh-4rem)] bg-white border border-gray-200 rounded-lg overflow-hidden animate-fade-in">
        {/* Sidebar */}
        <div className="hidden md:block w-1/3 lg:w-1/4 border-r border-gray-200">
          <ChatUserList conversations={conversations} />
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {chatPartner ? (
            <>
              {/* Header */}
              <div className="border-b border-gray-200 p-4 flex justify-between items-center">
                <div className="flex items-center">
                  <Avatar
                    src={chatPartner.avatarUrl}
                    alt={chatPartner.name}
                    size="md"
                    status={chatPartner.isOnline ? 'online' : 'offline'}
                    className="mr-3"
                  />
                  <div>
                    <h2 className="text-lg font-medium text-gray-900">
                      {chatPartner.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {chatPartner.isOnline ? 'Online' : 'Last seen recently'}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-full p-2"
                    onClick={() => setIsVideoCallActive(true)}
                  >
                    <Video size={18} />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-full p-2"
                  >
                    <Info size={18} />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
                {messages.length > 0 ? (
                  <div className="space-y-4">
                    {messages.map(msg => (
                      <ChatMessage
                        key={msg.id}
                        message={msg}
                        isCurrentUser={msg.senderId === currentUser.id}
                      />
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center">
                    <MessageCircle size={32} className="text-gray-400 mb-2" />
                    <p className="text-gray-500">No messages yet</p>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="border-t border-gray-200 p-4">
                <form onSubmit={handleSendMessage} className="flex space-x-2">
                  <Button variant="ghost" size="sm" className="rounded-full p-2">
                    <Smile size={20} />
                  </Button>

                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    fullWidth
                  />

                  <Button
                    type="submit"
                    size="sm"
                    disabled={!newMessage.trim()}
                    className="rounded-full p-2"
                  >
                    <Send size={18} />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              Select a conversation
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
