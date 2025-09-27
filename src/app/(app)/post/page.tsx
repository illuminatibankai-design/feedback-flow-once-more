
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Upload } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { db, storage } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';

const postSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  content: z.string().min(10, 'Content must be at least 10 characters.'),
  media: z.any().refine((files) => files?.length === 1, 'Image is required.'),
});

export default function PostPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [fileName, setFileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof postSchema>>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: '',
      content: '',
      media: undefined,
    },
  });

  const fileRef = form.register('media');

  async function onSubmit(values: z.infer<typeof postSchema>) {
    if (!user) {
        toast({
            title: 'Error',
            description: 'You must be logged in to create a post.',
            variant: 'destructive',
        });
        return;
    }

    setIsSubmitting(true);
    try {
      const file = values.media[0];
      const storageRef = ref(storage, `posts/${user.uid}/${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);

      await addDoc(collection(db, 'posts'), {
        title: values.title,
        content: values.content,
        imageUrl: downloadURL,
        author: {
          name: user.displayName || 'Anonymous',
          avatar: user.photoURL || `https://picsum.photos/seed/${user.uid}/100/100`,
        },
        likes: 0,
        comments: 0,
        createdAt: serverTimestamp(),
      });
      
      toast({
        title: 'Post Created!',
        description: 'Your concept has been shared with the community.',
        variant: 'default',
        className: 'bg-secondary text-secondary-foreground border-secondary-foreground/20'
      });
      form.reset();
      setFileName('');
      router.push('/feed');
    } catch (error) {
      console.error('Error creating post:', error);
      toast({
        title: 'Error',
        description: 'There was an error creating your post. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  if (!user) {
    return (
        <div className="container mx-auto p-4 flex justify-center items-center h-full">
            <p>You must be logged in to create a post.</p>
        </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-headline font-bold text-primary">
          Create a Post
        </h1>
        <p className="text-muted-foreground">
          Share your next big idea or concept.
        </p>
      </header>
      <Card className="max-w-2xl mx-auto bg-background/70 backdrop-blur-lg border border-foreground/10">
        <CardHeader>
          <CardTitle className="font-headline">New Concept</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Personal Drone Companion"
                        {...field}
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your concept in detail..."
                        className="resize-none"
                        rows={6}
                        {...field}
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="media"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image</FormLabel>
                    <FormControl>
                      <div className="relative border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 flex flex-col justify-center items-center text-center hover:border-primary transition-colors">
                        <Upload className="h-10 w-10 text-muted-foreground" />
                        <p className="mt-2 text-sm text-muted-foreground">
                          {fileName || 'Click or drag file to upload'}
                        </p>
                        <Input
                          type="file"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          accept="image/*"
                          {...fileRef}
                          onChange={(e) => {
                            field.onChange(e.target.files);
                            setFileName(e.target.files?.[0]?.name || '');
                          }}
                          disabled={isSubmitting}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full text-lg h-12 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold active:scale-95 transition-transform duration-150"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating Post...' : 'Create Post'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
