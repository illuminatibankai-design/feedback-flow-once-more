import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export default function VotePage() {
  const poll = {
    question: 'Which design for the cybernetic arm is superior?',
    optionOne: {
      text: 'Sleek & Minimal',
      imageUrl: 'https://picsum.photos/seed/cyberarm/400/400',
      votes: 134,
    },
    optionTwo: {
      text: 'Rugged & Tactical',
      imageUrl: 'https://picsum.photos/seed/ruggedarm/400/400',
      votes: 88,
    },
  };

  const totalVotes = poll.optionOne.votes + poll.optionTwo.votes;
  const optionOnePercentage = (poll.optionOne.votes / totalVotes) * 100;
  const optionTwoPercentage = (poll.optionTwo.votes / totalVotes) * 100;

  return (
    <div className="container mx-auto p-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-headline font-bold text-primary">
          Versus Polls
        </h1>
        <p className="text-muted-foreground">
          Cast your vote and shape the future.
        </p>
      </header>

      <Card className="max-w-4xl mx-auto bg-background/70 backdrop-blur-lg border border-foreground/10">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-center">
            {poll.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-8 p-8">
          <div className="flex flex-col items-center space-y-4 group">
            <h3 className="font-headline text-xl text-secondary">{poll.optionOne.text}</h3>
            <div className="relative w-full aspect-square rounded-lg overflow-hidden border-2 border-transparent group-hover:border-primary transition-all duration-300 group-hover:shadow-neon-primary">
              <Image
                src={poll.optionOne.imageUrl}
                alt={poll.optionOne.text}
                fill
                className="object-cover"
                data-ai-hint="cybernetic arm"
              />
            </div>
            <Button className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold text-lg h-12 active:scale-95 transition-transform duration-150">
              Vote A
            </Button>
            <div className="w-full text-center pt-2">
              <p className="font-bold text-xl text-primary">
                {optionOnePercentage.toFixed(1)}%
              </p>
              <p className="text-sm text-muted-foreground">
                ({poll.optionOne.votes} votes)
              </p>
            </div>
            <Progress
              value={optionOnePercentage}
              className="h-2 [&>div]:bg-primary"
            />
          </div>

          <div className="flex flex-col items-center space-y-4 group">
            <h3 className="font-headline text-xl text-secondary">{poll.optionTwo.text}</h3>
            <div className="relative w-full aspect-square rounded-lg overflow-hidden border-2 border-transparent group-hover:border-secondary transition-all duration-300 group-hover:shadow-neon-secondary">
              <Image
                src={poll.optionTwo.imageUrl}
                alt={poll.optionTwo.text}
                fill
                className="object-cover"
                data-ai-hint="tactical gear"
              />
            </div>
            <Button className="w-full bg-gradient-to-r from-secondary to-primary text-secondary-foreground font-bold text-lg h-12 active:scale-95 transition-transform duration-150">
              Vote B
            </Button>
            <div className="w-full text-center pt-2">
              <p className="font-bold text-xl text-secondary">
                {optionTwoPercentage.toFixed(1)}%
              </p>
              <p className="text-sm text-muted-foreground">
                ({poll.optionTwo.votes} votes)
              </p>
            </div>
            <Progress
              value={optionTwoPercentage}
              className="h-2 [&>div]:bg-secondary"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
