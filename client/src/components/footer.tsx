import { Link } from "wouter";
import { Sparkles, Mail, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">StyleVision</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Revolutionary AI-powered virtual fashion try-on. See how clothes look on you before buying.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/try-on" className="hover:text-foreground transition-colors" data-testid="link-footer-tryon">
                  Virtual Try-On
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="hover:text-foreground transition-colors" data-testid="link-footer-catalog">
                  Fashion Catalog
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-foreground transition-colors" data-testid="link-footer-gallery">
                  Saved Looks
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <span className="hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-help">
                  Help Center
                </span>
              </li>
              <li>
                <span className="hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-privacy">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-terms">
                  Terms of Service
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Stay Updated</h4>
            <p className="mb-4 text-sm text-muted-foreground">
              Get the latest fashion and AI updates.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter email"
                className="flex-1"
                data-testid="input-newsletter-email"
              />
              <Button size="icon" data-testid="button-newsletter-subscribe">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="ghost" size="icon" data-testid="button-social-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} StyleVision AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
