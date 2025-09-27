'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const companies = [
  'CyberDyne Systems',
  'OmniCorp',
  'Tyrell Corporation',
  'Stark Industries',
];

const feedbackSchema = z.object({
  company: z.string({ required_error: 'Please select a company.' }),
  feedback: z
    .string()
    .min(10, { message: 'Feedback must be at least 10 characters.' }),
});

export default function CompanyFeedbackPage() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof feedbackSchema>>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      feedback: '',
    },
  });

  function onSubmit(values: z.infer<typeof feedbackSchema>) {
    console.log(values);
    toast({
      title: 'Feedback Submitted!',
      description: `Your feedback for ${values.company} has been sent.`,
    });
    form.reset();
  }

  return (
    <div className="container mx-auto p-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-headline font-bold text-primary">
          Company Feedback
        </h1>
        <p className="text-muted-foreground">
          Help corporations improve their products.
        </p>
      </header>
      <Card className="max-w-2xl mx-auto bg-background/70 backdrop-blur-lg border border-foreground/10">
        <CardHeader>
          <CardTitle className="font-headline">Submit Your Feedback</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a company to give feedback to" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-popover/80 backdrop-blur-md border-primary/50">
                        {companies.map((company) => (
                          <SelectItem key={company} value={company}>
                            {company}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="feedback"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Feedback</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell us what you think..."
                        className="resize-none"
                        rows={6}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full h-12 text-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold active:scale-95 transition-transform duration-150"
              >
                Submit Feedback
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
