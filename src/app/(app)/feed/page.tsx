import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle, ThumbsUp } from 'lucide-react';

const posts = [
  {
    id: '1',
    author: { name: 'Cyber_Synth', avatar: 'https://picsum.photos/seed/avatar2/100/100' },
    title: 'Concept: AR HUD',
    content:
      'Imagine a world with augmented reality heads-up displays integrated into everyday life. Navigation, notifications, and information seamlessly overlaid on your vision.',
    image: 'https://picsum.photos/seed/city1/600/400',
    likes: 128,
    comments: 17,
  },
  {
    id: '2',
    author: { name: 'Neon_Blade', avatar: 'https://picsum.photos/seed/avatar1/100/100' },
    title: 'Idea: Personal AI Assistant',
    content:
      'A hyper-personalized AI that learns your habits to proactively manage your life. It anticipates your needs, schedules your day, and even suggests creative ideas.',
    image: 'https://picsum.photos/seed/neonlights/600/400',
    likes: 256,
    comments: 42,
  },
];

export default function FeedPage() {
  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-headline font-bold text-primary animate-pulse">
          SynthWave Feed
        </h1>
        <p className="text-muted-foreground">
          Latest concepts and ideas from the community.
        </p>
      </header>
      <div className="space-y-8">
        {posts.map((post) => (
          <Card
            key={post.id}
            className="bg-background/50 backdrop-blur-lg border border-foreground/10 overflow-hidden"
          >
            <CardHeader className="flex flex-row items-center gap-4">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={40}
                height={40}
                className="rounded-full border-2 border-secondary"
                data-ai-hint="profile avatar"
              />
              <div>
                <CardTitle className="font-headline text-xl text-primary">
                  {post.title}
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  by {post.author.name}
                </p>
              </div>
            </CardHeader>
            {post.image && (
              <div className="relative w-full aspect-video">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  data-ai-hint="futuristic city"
                />
              </div>
            )}
            <CardContent className="pt-6">
              <p>{post.content}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="flex gap-4 text-muted-foreground">
                <Button variant="ghost" size="sm" className="flex items-center gap-2 hover:text-primary">
                  <ThumbsUp className="h-4 w-4" /> {post.likes}
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2 hover:text-secondary">
                  <MessageCircle className="h-4 w-4" /> {post.comments}
                </Button>
              </div>
              <Button variant="link" className="text-secondary">Read More</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
