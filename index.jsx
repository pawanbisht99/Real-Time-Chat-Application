import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Send, Users, Circle, Search, MoreVertical, Paperclip, Smile, Phone, Video, Info } from 'lucide-react';

export default function ProfessionalChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [user, setUser] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const rooms = [
    { id: 1, name: 'General', unread: 3, lastMessage: 'Let\'s discuss the project timeline', lastTime: '2m ago' },
    { id: 2, name: 'Development Team', unread: 0, lastMessage: 'Code review completed', lastTime: '15m ago' },
    { id: 3, name: 'Design Review', unread: 1, lastMessage: 'New mockups are ready', lastTime: '1h ago' },
    { id: 4, name: 'Client Communication', unread: 0, lastMessage: 'Meeting scheduled for Monday', lastTime: '3h ago' }
  ];

  const firstNames = ['Sarah', 'Michael', 'Emily', 'David', 'Lisa', 'James', 'Maria', 'Robert', 'Jennifer', 'John', 
    'Patricia', 'William', 'Linda', 'Richard', 'Barbara', 'Joseph', 'Susan', 'Thomas', 'Jessica', 'Charles',
    'Karen', 'Christopher', 'Nancy', 'Daniel', 'Margaret', 'Matthew', 'Betty', 'Anthony', 'Sandra', 'Mark',
    'Ashley', 'Donald', 'Dorothy', 'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua',
    'Michelle', 'Kevin', 'Carol', 'Brian', 'Amanda', 'George', 'Melissa', 'Edward', 'Deborah', 'Ronald'];
  
  const lastNames = ['Johnson', 'Chen', 'Rodriguez', 'Kumar', 'Anderson', 'Smith', 'Williams', 'Brown', 'Jones', 'Garcia',
    'Miller', 'Davis', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Taylor', 'Thomas', 'Moore',
    'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez',
    'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen',
    'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell'];
  
  const roles = ['Product Manager', 'Lead Developer', 'UX Designer', 'Backend Engineer', 'QA Engineer', 
    'Frontend Developer', 'DevOps Engineer', 'Data Scientist', 'Marketing Manager', 'Sales Director',
    'Business Analyst', 'System Architect', 'Security Engineer', 'UI Designer', 'Scrum Master',
    'Technical Writer', 'Project Manager', 'Account Manager', 'Customer Success', 'HR Manager'];
  
  const statuses = ['online', 'online', 'online', 'away', 'offline'];
  
  const generateUsers = (count) => {
    const users = [];
    for (let i = 0; i < count; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const name = `${firstName} ${lastName}`;
      const avatar = `${firstName[0]}${lastName[0]}`;
      const role = roles[Math.floor(Math.random() * roles.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      
      users.push({ id: i + 1, name, role, status, avatar });
    }
    return users;
  };
  
  const teamMembers = generateUsers(50);

  const chatMessages = [
    'Great work on the latest release!',
    'Can someone review my pull request?',
    'Meeting starts in 10 minutes',
    'I agree with that approach',
    'Let me check and get back to you',
    'The deployment was successful',
    'We need to discuss the requirements',
    'Thanks for the quick response!',
    'I\'ll update the documentation',
    'The bug has been fixed',
    'Could you share the design mockups?',
    'I\'m working on it right now',
    'That\'s a good point',
    'Let\'s schedule a call to discuss',
    'The tests are passing now',
    'I\'ve sent you the files',
    'Can we push this to next sprint?',
    'The client approved the proposal',
    'I need help with this issue',
    'Everything looks good to me',
    'I\'ll be out of office tomorrow',
    'Could you provide more details?',
    'The performance has improved significantly',
    'I\'ve updated the ticket',
    'Let me know if you need anything',
    'The feature is ready for testing',
    'We should prioritize this',
    'I\'ll coordinate with the team',
    'Great idea! Let\'s implement it',
    'The analytics look promising',
    'I\'ve scheduled the demo',
    'Can we sync up later today?',
    'The API is working perfectly',
    'I appreciate your help on this',
    'Let\'s move forward with plan A',
    'The stakeholders are happy with the progress',
    'I\'ve assigned the tasks',
    'We hit our milestone today! 🎉',
    'The integration is complete',
    'I\'ll send the update by EOD'
  ];

  useEffect(() => {
    const defaultUser = { id: 999, name: 'You', role: 'Team Member', avatar: 'YO' };
    setUser(defaultUser);
    setSelectedRoom(rooms[0]);
    setOnlineUsers(teamMembers);

    const initialMessages = [];
    const startTime = Date.now() - 7200000;
    
    for (let i = 0; i < 15; i++) {
      const randomUser = teamMembers[Math.floor(Math.random() * Math.min(10, teamMembers.length))];
      const randomMessage = chatMessages[Math.floor(Math.random() * chatMessages.length)];
      
      initialMessages.push({
        id: i + 1,
        userId: randomUser.id,
        user: randomUser.name,
        avatar: randomUser.avatar,
        text: randomMessage,
        timestamp: new Date(startTime + (i * 300000)).toISOString(),
        status: 'read'
      });
    }
    
    setMessages(initialMessages);

    const messageInterval = setInterval(() => {
      const onlineMembers = teamMembers.filter(m => m.status === 'online');
      if (onlineMembers.length === 0) return;
      
      const randomUser = onlineMembers[Math.floor(Math.random() * onlineMembers.length)];
      const randomMessage = chatMessages[Math.floor(Math.random() * chatMessages.length)];
      
      const newMsg = {
        id: Date.now() + Math.random(),
        userId: randomUser.id,
        user: randomUser.name,
        avatar: randomUser.avatar,
        text: randomMessage,
        timestamp: new Date().toISOString(),
        status: 'read'
      };
      
      setMessages(prev => [...prev, newMsg]);
    }, 8000);

    const typingInterval = setInterval(() => {
      const shouldType = Math.random() > 0.6;
      setIsTyping(shouldType);
      
      if (shouldType) {
        setTimeout(() => setIsTyping(false), 3000);
      }
    }, 10000);

    const statusInterval = setInterval(() => {
      setOnlineUsers(prev => prev.map(user => ({
        ...user,
        status: Math.random() > 0.9 ? statuses[Math.floor(Math.random() * statuses.length)] : user.status
      })));
    }, 15000);

    return () => {
      clearInterval(messageInterval);
      clearInterval(typingInterval);
      clearInterval(statusInterval);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = useCallback(() => {
    if (!input.trim() || !user) return;

    const newMessage = {
      id: Date.now(),
      userId: user.id,
      user: user.name,
      avatar: user.avatar,
      text: input.trim(),
      timestamp: new Date().toISOString(),
      status: 'sent',
      isOwn: true
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');

    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
      ));
    }, 1000);

    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === newMessage.id ? { ...msg, status: 'read' } : msg
      ));
    }, 2000);

    setTimeout(() => {
      const onlineMembers = teamMembers.filter(m => m.status === 'online');
      if (onlineMembers.length === 0) return;
      
      const randomUser = onlineMembers[Math.floor(Math.random() * onlineMembers.length)];
      const responses = [
        'That sounds like a great approach!',
        'I agree with that direction.',
        'Let me review and get back to you.',
        'Perfect, I\'ll coordinate with the team.',
        'Thanks for the update!',
        'I\'ll take care of that right away.',
        'Good point! Let\'s discuss this further.',
        'I appreciate the heads up.',
        'Count me in for that!',
        'I\'ll look into it and report back.'
      ];
      
      const response = {
        id: Date.now() + 1,
        userId: randomUser.id,
        user: randomUser.name,
        avatar: randomUser.avatar,
        text: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toISOString(),
        status: 'read'
      };
      setMessages(prev => [...prev, response]);
    }, 4000);
  }, [input, user, teamMembers]);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  const filteredUsers = onlineUsers.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800 mb-3">Enterprise Chat</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Rooms List */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-3">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Channels</h2>
            {rooms.map(room => (
              <div
                key={room.id}
                onClick={() => setSelectedRoom(room)}
                className={`p-3 rounded-lg cursor-pointer mb-1 transition-colors ${
                  selectedRoom?.id === room.id ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-800 text-sm"># {room.name}</h3>
                  {room.unread > 0 && (
                    <span className="bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {room.unread}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 truncate">{room.lastMessage}</p>
                <span className="text-xs text-gray-400">{room.lastTime}</span>
              </div>
            ))}
          </div>

          {/* Online Users */}
          <div className="p-3 border-t border-gray-200">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
              Team Members ({filteredUsers.filter(u => u.status === 'online').length} online)
            </h2>
            {filteredUsers.map(member => (
              <div key={member.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer mb-1">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
                    {member.avatar}
                  </div>
                  <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(member.status)}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{member.name}</p>
                  <p className="text-xs text-gray-500 truncate">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
              #
            </div>
            <div>
              <h2 className="font-semibold text-gray-800">{selectedRoom?.name}</h2>
              <p className="text-xs text-gray-500">{onlineUsers.filter(u => u.status === 'online').length} members online</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Phone size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Video size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Info size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MoreVertical size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="max-w-4xl mx-auto space-y-4">
            {messages.map((msg, idx) => {
              const showAvatar = idx === 0 || messages[idx - 1].userId !== msg.userId;
              const isOwn = msg.isOwn;

              return (
                <div key={msg.id} className={`flex gap-3 ${isOwn ? 'flex-row-reverse' : ''}`}>
                  {showAvatar ? (
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${
                      isOwn ? 'from-green-500 to-emerald-600' : 'from-blue-500 to-indigo-600'
                    } flex items-center justify-center text-white text-sm font-semibold flex-shrink-0`}>
                      {msg.avatar}
                    </div>
                  ) : (
                    <div className="w-10" />
                  )}
                  <div className={`flex-1 ${isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
                    {showAvatar && (
                      <div className={`flex items-center gap-2 mb-1 ${isOwn ? 'flex-row-reverse' : ''}`}>
                        <span className="text-sm font-semibold text-gray-800">{msg.user}</span>
                        <span className="text-xs text-gray-500">{formatTime(msg.timestamp)}</span>
                      </div>
                    )}
                    <div className={`inline-block max-w-2xl px-4 py-2 rounded-2xl ${
                      isOwn 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-white border border-gray-200 text-gray-800'
                    }`}>
                      <p className="text-sm leading-relaxed break-words">{msg.text}</p>
                    </div>
                    {isOwn && msg.status && (
                      <span className="text-xs text-gray-400 mt-1">
                        {msg.status === 'sent' && '✓ Sent'}
                        {msg.status === 'delivered' && '✓✓ Delivered'}
                        {msg.status === 'read' && '✓✓ Read'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            {isTyping && (
              <div className="flex gap-3 items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white text-sm font-semibold">
                  <Circle size={8} className="fill-current" />
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 p-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end gap-2 bg-gray-50 rounded-xl border border-gray-200 p-2">
              <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                <Paperclip size={20} className="text-gray-600" />
              </button>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                rows={1}
                className="flex-1 bg-transparent px-2 py-2 text-sm focus:outline-none resize-none max-h-32"
                style={{ minHeight: '40px' }}
              />
              <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                <Smile size={20} className="text-gray-600" />
              </button>
              <button
                onClick={handleSendMessage}
                disabled={!input.trim()}
                className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Press Enter to send • Shift + Enter for new line
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
