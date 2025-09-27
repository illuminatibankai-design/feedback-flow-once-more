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
import { MessageCircle, ThumbsUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  doc,
  updateDoc,
  increment,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';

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

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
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
  }, []);

  const handleLike = async (postId: string) => {
    try {
        const postRef = doc(db, 'posts', postId);
        await updateDoc(postRef, {
        likes: increment(1),
        });
    } catch (error) {
        console.error("Error liking post: ", error);
    }
  };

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
        {loading &&
          Array.from({ length: 3 }).map((_, index) => (
            <Card
              key={index}
              className="bg-background/50 backdrop-blur-lg border border-foreground/10 overflow-hidden"
            >
              <CardHeader className="flex flex-row items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                </div>
              </CardHeader>
              <CardContent>
                 <Skeleton className="h-4 w-full mb-4" />
                 <Skeleton className="h-4 w-4/5" />
              </CardContent>
              <Skeleton className="w-full aspect-video" />
              <CardFooter className="flex justify-between mt-4">
                <div className="flex gap-4">
                  <Skeleton className="h-8 w-20" />
                  <Skeleton className="h-8 w-20" />
                </div>
              </CardFooter>
            </Card>
          ))}

        {!loading && posts.map((post) => (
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
             <CardContent>
              <p>{post.content}</p>
            </CardContent>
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
            <CardFooter className="flex justify-between mt-4">
              <div className="flex gap-4 text-muted-foreground">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2 hover:text-primary"
                  onClick={() => handleLike(post.id)}
                >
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