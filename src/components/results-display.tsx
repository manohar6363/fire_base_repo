"use client";

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { SubmissionResult } from '@/lib/types';
import { Lightbulb, RefreshCcw } from 'lucide-react';

interface ResultsDisplayProps {
  result: SubmissionResult;
  onReset: () => void;
}

export function ResultsDisplay({ result, onReset }: ResultsDisplayProps) {
  const { formData, apiResponse } = result;

  return (
    <Card className="w-full animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle>Submission Received</CardTitle>
        <CardDescription>
          Thank you for your submission. Here is the summary and our analysis.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2 text-foreground">Your Submission</h3>
          <div className="space-y-2 text-sm text-muted-foreground p-4 border rounded-md bg-background/50">
            <p><strong className="text-foreground/80">Name:</strong> {formData.name}</p>
            <p><strong className="text-foreground/80">Email:</strong> {formData.email}</p>
            <p><strong className="text-foreground/80">Age:</strong> {formData.age}</p>
            <p><strong className="text-foreground/80">Message:</strong> "{formData.message}"</p>
          </div>
        </div>
        
        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-2 text-foreground">API Response</h3>
            <Alert className="bg-primary/10 border-primary/50">
              <Lightbulb className="h-4 w-4 text-primary" />
              <AlertTitle className="text-primary">{apiResponse.message}</AlertTitle>
              <AlertDescription>
                <strong>Prediction:</strong> {apiResponse.prediction}
              </AlertDescription>
            </Alert>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button onClick={onReset} variant="outline">
          <RefreshCcw className="mr-2 h-4 w-4" />
          Submit Another Response
        </Button>
      </CardFooter>
    </Card>
  );
}
