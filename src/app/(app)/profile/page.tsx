'use client';

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle, ThumbsUp, User, Mail, Edit, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  where,
} from 'firebase/firestore';
import { db, auth } from '@/lib/firebase';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/lib/auth';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

interface Post {
  id: string;
  author: { name: string; avatar: string };
  title: string;
  content: string;
  imageUrl: string;
  likes: number;
  comments: number;
  createdAt: any;
}

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const q = query(
        collection(db, 'posts'),
        where('author.name', '==', user.displayName),
        orderBy('createdAt', 'desc')
      );
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const postsData: Post[] = [];
        querySnapshot.forEach((doc) => {
          postsData.push({ id: doc.id, ...doc.data() } as Post);
        });
        setPosts(postsData);
        setLoading(false);
      }, (error) => {
        console.error("Error fetching posts: ", error);
        setLoading(false);
      });

      return () => unsubscribe();
    } else if (!authLoading) {
        setLoading(false);
    }
  }, [user, authLoading]);
  
  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  }

  if (authLoading || loading) {
      return <div className="flex items-center justify-center h-screen">Loading profile...</div>
  }
  
  if (!user) {
      return <div className="flex items-center justify-center h-screen">Please login to see your profile.</div>
  }

  return (
    <div className="container mx-auto p-4 text-foreground">
      <header className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-10">
        <div className="relative h-32 w-32 shrink-0">
          <Image
            src={user.photoURL || `https://picsum.photos/seed/${user.uid}/200/200`}
            alt="User avatar"
            fill
            className="rounded-full object-cover border-4 border-primary shadow-neon-primary"
            data-ai-hint="profile avatar"
          />
        </div>
        <div className="text-center sm:text-left">
          <h1 className="text-4xl font-headline font-bold text-primary">
            {user.displayName}
          </h1>
          <p className="text-muted-foreground flex items-center justify-center sm:justify-start gap-2">
            <Mail className="h-4 w-4" />
            {user.email}
          </p>
          <div className="flex gap-2 mt-4">
             <Button
                variant="outline"
                size="sm"
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground hover:shadow-neon-secondary transition-all duration-300 active:scale-95"
              >
                <Edit className="mr-2 h-4 w-4" /> Edit Profile
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all duration-300 active:scale-95"
              >
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
          </div>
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
          <div className="space-y-8">
            {posts.length > 0 ? (
              posts.map((post) => (
                <Card
                  key={post.id}
                  className="bg-background/50 backdrop-blur-lg border border-foreground/10 overflow-hidden"
                >
                  <CardHeader>
                    <CardTitle className="font-headline text-xl text-primary">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  {post.imageUrl && (
                    <div className="relative w-full aspect-video">
                      <Image
                        src={post.imageUrl}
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
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex items-center gap-2"
                        disabled
                      >
                        <ThumbsUp className="h-4 w-4" /> {post.likes}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex items-center gap-2"
                        disabled
                      >
                        <MessageCircle className="h-4 w-4" /> {post.comments}
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <Card className="bg-background/50 backdrop-blur-lg border border-foreground/10">
                <CardContent className="p-6 text-center text-muted-foreground">
                  <p>Your created posts will appear here.</p>
                </CardContent>
              </Card>
            )}
          </div>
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
