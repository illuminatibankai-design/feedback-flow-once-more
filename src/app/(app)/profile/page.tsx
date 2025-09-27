'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


export default function ProfilePage() {

  return (
    <div className="container mx-auto p-4 text-foreground">
       <header className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-10">
        <div className="text-center sm:text-left">
          <h1 className="text-4xl font-headline font-bold text-primary">
            Profile
          </h1>
          <p className="text-muted-foreground">
            View your posts and feedback.
          </p>
        </div>
      </header>

      <Tabs defaultValue="posts" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-background/50 border border-foreground/10">
          <TabsTrigger
            value="posts"
            className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-inner"
          >
            My Posts
          </TabsTrigger>
          <TabsTrigger
            value="feedback"
            className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-inner"
          >
            My Feedback
          </TabsTrigger>
        </TabsList>
        <TabsContent value="posts" className="mt-6">
          <Card className="bg-background/50 backdrop-blur-lg border border-foreground/10">
            <CardContent className="p-6 text-center text-muted-foreground">
              <p>This feature is coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="feedback" className="mt-6">
          <Card className="bg-background/50 backdrop-blur-lg border border-foreground/10">
            <CardContent className="p-6 text-center text-muted-foreground">
              <p>This feature is coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
