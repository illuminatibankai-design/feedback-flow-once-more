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
  'Apple',
  'Google',
  'Tesla',
  'Microsoft',
  'Amazon',
  'Facebook',
  'Netflix',
  'NVIDIA',
  'Intel',
  'AMD',
  'SpaceX',
  'Blue Origin',
  'Virgin Galactic',
  'Boston Dynamics',
  'Samsung',
  'Sony',
  'LG',
  'Toyota',
  'Ford',
  'General Motors',
  'Honda',
  'Hyundai',
  'Nissan',
  'Volkswagen',
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Porsche',
  'Ferrari',
  'Lamborghini',
  'Coca-Cola',
  'PepsiCo',
  'McDonald\'s',
  'Burger King',
  'Starbucks',
  'Dunkin\'',
  'Nike',
  'Adidas',
  'Puma',
  'Under Armour',
  'Disney',
  'Warner Bros.',
  'Universal',
  'Paramount',
  '20th Century Studios',
  'Lionsgate',
  'AT&T',
  'Verizon',
  'T-Mobile',
  'Comcast',
  'Charter Communications',
  'Qualcomm',
  'Broadcom',
  'Oracle',
  'IBM',
  'SAP',
  'Salesforce',
  'Adobe',
  'Cisco',
  'HP',
  'Dell',
  'Lenovo',
  'Asus',
  'Acer',
  'Razer',
  'Corsair',
  'Logitech',
  'Boeing',
  'Airbus',
  'Lockheed Martin',
  'Northrop Grumman',
  'Raytheon',
  'General Dynamics',
  'BAE Systems',
  'ExxonMobil',
  'Shell',
  'BP',
  'Chevron',
  'TotalEnergies',
  'Walmart',
  'Target',
  'Costco',
  'Home Depot',
  'Lowe\'s',
  'Best Buy',
  'GameStop',
  'JPMorgan Chase',
  'Bank of America',
  'Wells Fargo',
  'Citigroup',
  'Goldman Sachs',
  'Morgan Stanley',
  'American Express',
  'Visa',
  'Mastercard',
  'PayPal',
  'Square',
  'Stripe',
  'Coinbase',
  'Binance',
  'Johnson & Johnson',
  'Pfizer',
  'Moderna',
  'AstraZeneca',
  'Merck',
  'Bristol Myers Squibb',
  'Gilead Sciences',
  'Amgen',
  'Biogen',
  'Procter & Gamble',
  'Unilever',
  'L\'Oréal',
  'Estée Lauder',
  'Colgate-Palmolive',
  'Kimberly-Clark',
  '3M',
  'General Electric',
  'Siemens',
  'Honeywell',
  'Caterpillar',
  'John Deere',
  'UPS',
  'FedEx',
  'DHL',
  'Union Pacific',
  'BNSF',
  'Delta Air Lines',
  'American Airlines',
  'United Airlines',
  'Southwest Airlines',
  'Lufthansa',
  'Emirates',
  'Qatar Airways',
  'Singapore Airlines',
  'Marriott',
  'Hilton',
  'Hyatt',
  'Airbnb',
  'Uber',
  'Lyft',
  'DoorDash',
  'Grubhub',
  'Instacart',
  'Shopify',
  'Etsy',
  'eBay',
  'Spotify',
  'Tencent',
  'Alibaba',
  'Baidu',
  'ByteDance',
  'Huawei',
  'Xiaomi',
  'Nintendo',
  'Electronic Arts',
  'Activision Blizzard',
  'Take-Two Interactive',
  'Ubisoft',
  'Square Enix',
  'Capcom',
  'Sega',
  'Bandai Namco',
  'Konami',
  'Roblox',
  'Epic Games',
  'Unity Technologies',
  'Discord',
  'Slack',
  'Zoom',
  'Twitch',
  'Reddit',
  'Twitter (X)',
  'Pinterest',
  'Snap',
  'LinkedIn',
  'TikTok',
  'Zoom',
  'Intel',
  'AMD'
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
