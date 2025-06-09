import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Bot, 
  Send, 
  Loader2, 
  MessageCircle,
  Lightbulb,
  TrendingUp,
  Shield,
  Coins,
  Users,
  BarChart3
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface ExampleQuestion {
  question: string;
  category: string;
  icon: any;
}

export default function TokenizationBotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hello! I\'m your J&PJ Solutions Inc. tokenization expert. I can help you understand real estate tokenization, market trends, investment strategies, and answer any questions about our platform. What would you like to learn?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const exampleQuestions: ExampleQuestion[] = [
    {
      question: "What is real estate tokenization?",
      category: "Basics",
      icon: Lightbulb
    },
    {
      question: "How secure are tokenized real estate investments?",
      category: "Security",
      icon: Shield
    },
    {
      question: "What are the current market trends in real estate tokenization?",
      category: "Market",
      icon: TrendingUp
    },
    {
      question: "How do I start investing with just $50?",
      category: "Investment",
      icon: Coins
    },
    {
      question: "What are the regulatory considerations for tokenized real estate?",
      category: "Legal",
      icon: BarChart3
    },
    {
      question: "How does tokenization compare to traditional real estate investing?",
      category: "Comparison",
      icon: Users
    }
  ];

  const askBotMutation = useMutation({
    mutationFn: async (question: string) => {
      const response = await apiRequest("POST", "/api/tokenization-bot", {
        question
      });
      return response.json();
    },
    onSuccess: (data) => {
      const botMessage: Message = {
        id: Date.now().toString(),
        type: 'bot',
        content: data.answer,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    },
    onError: (error) => {
      const errorMessage: Message = {
        id: Date.now().toString(),
        type: 'bot',
        content: 'I apologize, but I encountered an error while processing your question. Please try again or contact our support team.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  });

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    askBotMutation.mutate(inputValue);
    setInputValue('');
  };

  const handleExampleClick = (question: string) => {
    setInputValue(question);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen pt-16 bg-obsidian">
      {/* Hero Section */}
      <section className="py-12 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-topaz/20 rounded-full flex items-center justify-center">
                <Bot className="w-8 h-8 text-topaz" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">Tokenization Expert Bot</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Your AI-powered guide to real estate tokenization. Ask me anything about blockchain real estate, 
              investment strategies, market trends, or our J&PJ Solutions Inc. platform.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="bg-charcoal border-slate-dark h-[600px] flex flex-col">
              <CardHeader className="border-b border-slate-dark">
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-topaz" />
                  Chat with Tokenization Expert
                </CardTitle>
              </CardHeader>
              
              <CardContent className="flex-1 p-0">
                <ScrollArea className="h-[450px] p-6">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] p-4 rounded-lg ${
                            message.type === 'user'
                              ? 'bg-topaz text-obsidian ml-4'
                              : 'bg-slate-dark text-white mr-4'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {message.type === 'bot' && (
                              <Bot className="w-5 h-5 text-topaz mt-0.5 flex-shrink-0" />
                            )}
                            <div className="flex-1">
                              <p className="whitespace-pre-wrap">{message.content}</p>
                              <p className={`text-xs mt-2 ${
                                message.type === 'user' ? 'text-obsidian/70' : 'text-gray-400'
                              }`}>
                                {message.timestamp.toLocaleTimeString()}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {askBotMutation.isPending && (
                      <div className="flex justify-start">
                        <div className="bg-slate-dark text-white p-4 rounded-lg mr-4">
                          <div className="flex items-center gap-3">
                            <Loader2 className="w-5 h-5 text-topaz animate-spin" />
                            <p>Analyzing your question...</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
                
                <div className="border-t border-slate-dark p-4">
                  <div className="flex gap-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask about tokenization, investments, market trends..."
                      className="bg-obsidian border-slate-dark text-white"
                      disabled={askBotMutation.isPending}
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputValue.trim() || askBotMutation.isPending}
                      className="btn-topaz"
                    >
                      {askBotMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Example Questions Sidebar */}
          <div className="space-y-6">
            <Card className="bg-charcoal border-slate-dark">
              <CardHeader>
                <CardTitle className="text-xl text-topaz">Popular Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {exampleQuestions.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => handleExampleClick(example.question)}
                    className="w-full text-left p-3 bg-obsidian hover:bg-slate-dark rounded-lg transition-colors duration-200 border border-slate-dark hover:border-topaz/50"
                  >
                    <div className="flex items-start gap-3">
                      <example.icon className="w-5 h-5 text-topaz mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <Badge variant="outline" className="text-xs mb-2 border-topaz/50 text-topaz">
                          {example.category}
                        </Badge>
                        <p className="text-sm text-gray-300">{example.question}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-charcoal border-slate-dark">
              <CardHeader>
                <CardTitle className="text-lg text-topaz">Expert Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-obsidian rounded-lg">
                  <TrendingUp className="w-5 h-5 text-topaz" />
                  <div>
                    <p className="text-sm font-medium">Real-time Market Data</p>
                    <p className="text-xs text-gray-400">Current trends and analysis</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-obsidian rounded-lg">
                  <Shield className="w-5 h-5 text-topaz" />
                  <div>
                    <p className="text-sm font-medium">Security Insights</p>
                    <p className="text-xs text-gray-400">Blockchain and regulatory info</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-obsidian rounded-lg">
                  <BarChart3 className="w-5 h-5 text-topaz" />
                  <div>
                    <p className="text-sm font-medium">Investment Strategies</p>
                    <p className="text-xs text-gray-400">Personalized recommendations</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}