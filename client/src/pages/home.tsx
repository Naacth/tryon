import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Sparkles,
  Camera,
  Shirt,
  Heart,
  ArrowRight,
  CheckCircle,
  Zap,
  Shield,
  TrendingDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Camera,
    title: "Upload Your Photo",
    description:
      "Simply upload a photo of yourself and let our AI analyze your body shape and pose.",
  },
  {
    icon: Shirt,
    title: "Browse Catalog",
    description:
      "Explore our virtual catalog with hundreds of clothing items from various styles and brands.",
  },
  {
    icon: Sparkles,
    title: "AI Try-On",
    description:
      "Our advanced AI instantly shows how the clothes look on you with stunning accuracy.",
  },
  {
    icon: Heart,
    title: "Save Favorites",
    description:
      "Save your favorite looks to your personal gallery and share them with friends.",
  },
];

const stats = [
  { value: "70%", label: "Fewer Returns", icon: TrendingDown },
  { value: "10K+", label: "Happy Users", icon: Heart },
  { value: "500+", label: "Fashion Items", icon: Shirt },
  { value: "3s", label: "Processing Time", icon: Zap },
];

const benefits = [
  "See exactly how clothes fit before buying",
  "Save time with instant virtual try-ons",
  "Reduce returns and environmental impact",
  "Discover your perfect style with AI assistance",
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        
        <div className="absolute top-20 right-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 left-10 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Sparkles className="h-4 w-4" />
                AI-Powered Fashion Technology
              </div>

              <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Try Before You Buy,{" "}
                <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                  Virtually
                </span>
              </h1>

              <p className="mb-8 text-lg text-muted-foreground lg:text-xl">
                Experience the future of fashion shopping. Upload your photo and see
                how any outfit looks on you instantly with our advanced AI technology.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <Link href="/try-on">
                  <Button size="lg" className="gap-2 w-full sm:w-auto" data-testid="button-hero-start">
                    Start Virtual Try-On
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/catalog">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto"
                    data-testid="button-hero-browse"
                  >
                    Browse Catalog
                  </Button>
                </Link>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                {benefits.slice(0, 2).map((benefit, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    {benefit}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card to-muted shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-4 p-8 text-center">
                    <div className="rounded-full bg-primary/10 p-6">
                      <Camera className="h-16 w-16 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Virtual Try-On Preview</h3>
                    <p className="text-muted-foreground">
                      Upload your photo to see the magic happen
                    </p>
                    <div className="mt-4 flex gap-2">
                      <div className="h-16 w-12 rounded-lg bg-muted animate-pulse" />
                      <div className="h-16 w-12 rounded-lg bg-muted animate-pulse delay-100" />
                      <div className="h-16 w-12 rounded-lg bg-muted animate-pulse delay-200" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -right-4 rounded-xl border border-border bg-card p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-green-500/10 p-2">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <p className="font-medium">Perfect Fit!</p>
                    <p className="text-sm text-muted-foreground">AI Confidence: 98%</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-3xl font-bold" data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              How It Works
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Experience seamless virtual try-on in just a few simple steps
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="h-full border-card-border p-6 text-center hover-elevate">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="mb-2 flex items-center justify-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <h3 className="font-semibold">{feature.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 text-3xl font-bold sm:text-4xl">
                Why Choose StyleVision AI?
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                Our advanced AI technology provides the most accurate virtual try-on
                experience, helping you make confident fashion decisions.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 rounded-full bg-green-500/10 p-1">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    </div>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/try-on">
                  <Button size="lg" className="gap-2" data-testid="button-benefits-cta">
                    Try It Now
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <Card className="border-card-border p-6 hover-elevate">
                <Zap className="mb-3 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-semibold">Lightning Fast</h3>
                <p className="text-sm text-muted-foreground">
                  Get results in seconds, not minutes
                </p>
              </Card>
              <Card className="border-card-border p-6 hover-elevate sm:mt-8">
                <Shield className="mb-3 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-semibold">Privacy First</h3>
                <p className="text-sm text-muted-foreground">
                  Your photos are processed securely
                </p>
              </Card>
              <Card className="border-card-border p-6 hover-elevate">
                <Sparkles className="mb-3 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-semibold">AI Precision</h3>
                <p className="text-sm text-muted-foreground">
                  Accurate fitting with advanced ML
                </p>
              </Card>
              <Card className="border-card-border p-6 hover-elevate sm:mt-8">
                <Heart className="mb-3 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-semibold">Save & Share</h3>
                <p className="text-sm text-muted-foreground">
                  Keep your favorite looks forever
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-3xl font-bold sm:text-4xl">
              Ready to Transform Your Shopping Experience?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join thousands of users who are already shopping smarter with AI-powered virtual try-on.
            </p>
            <Link href="/try-on">
              <Button size="lg" className="gap-2" data-testid="button-final-cta">
                Start Your Virtual Try-On
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
