import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function ChatPage() {
  const conversations = [
    {
      id: '1',
      name: 'Neon_Blade',
      lastMessage: 'See you in the Grid.',
      avatar: 'https://picsum.photos/seed/chat1/100/100',
    },
    {
      id: '2',
      name: 'Echo_Rider',
      lastMessage: 'The new OmniCorp update is slick.',
      avatar: 'https://picsum.photos/seed/chat2/100/100',
    },
    {
      id: '3',
      name: 'Data_Witch',
      lastMessage: 'Did you crack the Tyrell code?',
      avatar: 'https://picsum.photos/seed/chat3/100/100',
    },
     {
      id: '4',
      name: 'Synth_Runner',
      lastMessage: 'The data stream is unstable tonight.',
      avatar: 'https://picsum.photos/seed/chat4/100/100',
    },
  ];

  return (
    <div className="container mx-auto p-4 max-w-2xl">
       <header className="mb-8 text-center">
        <h1 className="text-4xl font-headline font-bold text-primary">
          Chat
        </h1>
        <p className="text-muted-foreground">
          Connect with other visionaries.
        </p>
      </header>

      <Card className="bg-background/70 backdrop-blur-lg border border-foreground/10">
        <CardContent className="p-0">
         <div className="p-4 border-b border-foreground/10">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((convo, index) => (
              <div
                key={convo.id}
                className={`flex items-center p-4 hover:bg-accent/50 cursor-pointer transition-colors ${index < conversations.length -1 ? 'border-b border-foreground/10' : ''}`}
              >
                <Avatar className="h-12 w-12 border-2 border-secondary/50">
                  <AvatarImage src={convo.avatar} alt={convo.name} data-ai-hint="profile avatar" />
                  <AvatarFallback>{convo.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="ml-4 overflow-hidden">
                  <p className="font-bold font-headline">{convo.name}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {convo.lastMessage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
