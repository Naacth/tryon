import { Link } from "wouter";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mb-8">
          <span className="text-8xl font-bold text-primary/20 sm:text-9xl">404</span>
        </div>
        
        <div className="mb-8 rounded-full bg-muted p-6 inline-flex">
          <Search className="h-12 w-12 text-muted-foreground" />
        </div>

        <h1 className="mb-4 text-2xl font-bold sm:text-3xl">Page Not Found</h1>
        <p className="mb-8 max-w-md text-muted-foreground">
          Oops! The page you're looking for seems to have wandered off into the fashion void. 
          Let's get you back on track.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link href="/">
            <Button className="gap-2 w-full sm:w-auto" data-testid="button-go-home">
              <Home className="h-4 w-4" />
              Go to Home
            </Button>
          </Link>
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="gap-2"
            data-testid="button-go-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
