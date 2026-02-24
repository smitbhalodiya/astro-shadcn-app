import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function WelcomeCard() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Welcome to Astro + shadcn/ui</CardTitle>
        <CardDescription>
          A powerful combination of performance and beautiful design.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          You're looking at a React component with shadcn/ui styling, rendered
          inside an Astro page. The best of both worlds — Astro's performance
          with React's interactivity exactly where you need it.
        </p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button asChild>
          <a href="/dashboard-shell">Open Dashboard Shell</a>
        </Button>
        <Button variant="outline" asChild>
          <a href="/dashboard">Open Dashboard</a>
        </Button>
      </CardFooter>
    </Card>
  );
}
