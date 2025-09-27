import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Mail, Edit } from 'lucide-react';

export default function ProfilePage() {
  // In a real app, this would come from a user context or API call
  const user = {
    name: 'Cyber_Synth',
    email: 'synth@example.com',
    avatar: 'https://picsum.photos/seed/avatar2/200/200',
  };

  return (
    <div className="container mx-auto p-4 text-foreground">
      <header className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-10">
        <div className="relative h-32 w-32 shrink-0">
          <Image
            src={user.avatar}
            alt="User avatar"
            fill
            className="rounded-full object-cover border-4 border-primary shadow-neon-primary"
            data-ai-hint="profile avatar"
          />
        </div>
        <div className="text-center sm:text-left">
          <h1 className="text-4xl font-headline font-bold text-primary">
            {user.name}
          </h1>
          <p className="text-muted-foreground flex items-center justify-center sm:justify-start gap-2">
            <Mail className="h-4 w-4" />
            {user.email}
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground hover:shadow-neon-secondary transition-all duration-300 active:scale-95"
          >
            <Edit className="mr-2 h-4 w-4" /> Edit Profile
          </Button>
        </div>
      </header>

      <Tabs defaultValue="posts" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-background/50 border border-foreground/10">
          <TabsTrigger
            value="posts"
            className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-inner"
          >
            Posts
          </TabsTrigger>
          <TabsTrigger
            value="feedback"
            className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-inner"
          >
            Company Feedback
          </TabsTrigger>
        </TabsList>
        <TabsContent value="posts" className="mt-6">
          <Card className="bg-background/50 backdrop-blur-lg border border-foreground/10">
            <CardContent className="p-6 text-center text-muted-foreground">
              <p>Your created posts will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="feedback" className="mt-6">
          <Card className="bg-background/50 backdrop-blur-lg border border-foreground/10">
            <CardContent className="p-6 text-center text-muted-foreground">
              <p>Your submitted company feedback will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
