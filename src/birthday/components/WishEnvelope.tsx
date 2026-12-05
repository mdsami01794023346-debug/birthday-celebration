import React from 'react';
import { motion } from 'motion/react';
import { Mail, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface WishEnvelopeProps {
  messages: string[];
}

export const WishEnvelope: React.FC<WishEnvelopeProps> = ({ messages }) => {
  const greeting = messages.map((message) => message.trim()).filter(Boolean);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label="Open your greeting"
          className="fixed right-4 top-4 z-30 gap-2 rounded-full border-primary/45 bg-background/85 px-4 text-foreground shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:bg-accent"
        >
          <Mail className="size-4 text-primary" />
          <span>Open</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[85dvh] w-[calc(100vw-2rem)] max-w-xl overflow-y-auto border-border bg-card p-0 text-card-foreground shadow-2xl">
        <motion.section
          initial={{ opacity: 0, y: 18, rotateX: -5 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.42, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative overflow-hidden rounded-lg border border-border bg-card px-6 py-10 sm:px-10"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary/80" />
          <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full border border-primary/20" />
          <div className="pointer-events-none absolute -right-5 -top-5 size-20 rounded-full border border-primary/25" />

          <DialogHeader className="items-center text-center">
            <div className="mb-2 flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Sparkles className="size-5" aria-hidden="true" />
            </div>
            <DialogTitle className="text-2xl font-semibold text-foreground">
              A little note for you
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Made with love, just for this moment.
            </DialogDescription>
          </DialogHeader>

          <div className="relative mt-7 space-y-4 text-center">
            {greeting.length > 0 ? (
              greeting.map((line, index) => (
                <p
                  key={`${index}-${line}`}
                  className={`whitespace-pre-wrap break-words leading-relaxed ${
                    index === 0
                      ? 'text-xl font-semibold text-foreground sm:text-2xl'
                      : 'text-base text-muted-foreground sm:text-lg'
                  }`}
                >
                  {line}
                </p>
              ))
            ) : (
              <p className="text-lg text-muted-foreground">A little wish, made just for you.</p>
            )}
          </div>
        </motion.section>
      </DialogContent>
    </Dialog>
  );
};