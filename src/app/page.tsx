"use client";

import { useState } from 'react';
import type { SubmissionResult } from '@/lib/types';
import { FormFlowForm } from '@/components/formflow-form';
import { ResultsDisplay } from '@/components/results-display';
import { Button } from '@/components/ui/button';
import { ArrowDown, BotMessageSquare } from 'lucide-react';

export default function Home() {
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const handleSuccess = (data: SubmissionResult) => {
    setResult(data);
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleReset = () => {
    setResult(null);
    setTimeout(() => {
      document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="flex items-center gap-3 mb-12">
          <BotMessageSquare className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">FormFlow</h1>
        </header>

        <section className="text-center min-h-[calc(80vh)] flex flex-col items-center justify-center">
          <h2 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text mb-4">
            Unlock Insights from Your Data
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            FormFlow provides a seamless way to collect information and receive intelligent predictions. Fill out the form to see it in action.
          </p>
          <a href="#form-section">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Get Started <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </a>
        </section>

        <div id="form-section" className="pt-20">
          {!result ? (
            <FormFlowForm onSuccess={handleSuccess} />
          ) : (
             <div id="results-section">
              <ResultsDisplay result={result} onReset={handleReset} />
             </div>
          )}
        </div>
        
        <footer className="text-center mt-16 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} FormFlow. All Rights Reserved.</p>
        </footer>
      </div>
    </main>
  );
}
