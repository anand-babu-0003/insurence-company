'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { Copy, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { handleGenerateContent, GenerateContentSchema } from './actions';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Sparkles className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Content
        </>
      )}
    </Button>
  );
}

export default function ContentGeneratorPage() {
  const { toast } = useToast();
  const [formState, formAction] = useFormState(handleGenerateContent, {
    data: null,
    error: null,
  });

  const form = useForm<z.infer<typeof GenerateContentSchema>>({
    resolver: zodResolver(GenerateContentSchema),
    defaultValues: {
      section: 'Blog',
      topic: '',
      tone: 'professional',
      style: 'informative',
    },
  });

  const copyToClipboard = () => {
    if (formState.data) {
      navigator.clipboard.writeText(formState.data);
      toast({
        title: 'Copied to clipboard!',
        description: 'The generated content has been copied.',
      });
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">AI Content Generator</h1>
        <p className="text-muted-foreground mt-1">
          Create engaging content for your website with the power of AI.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Content Details</CardTitle>
            <CardDescription>
              Provide the details for the content you want to generate.
            </CardDescription>
          </CardHeader>
          <form action={formAction} >
            <CardContent className="space-y-4">
              <Form {...form}>
                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Topic</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 'The Importance of Life Insurance'" {...field} name="topic" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <FormField
                    control={form.control}
                    name="section"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Section</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} name="section">
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a section" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="About Us">About Us</SelectItem>
                            <SelectItem value="Blog">Blog</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="tone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tone</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} name="tone">
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a tone" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="professional">Professional</SelectItem>
                            <SelectItem value="casual">Casual</SelectItem>
                            <SelectItem value="friendly">Friendly</SelectItem>
                            <SelectItem value="formal">Formal</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                 <FormField
                    control={form.control}
                    name="style"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Style</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} name="style">
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a style" /></SelectTrigger>
FormControl>
                          <SelectContent>
                            <SelectItem value="informative">Informative</SelectItem>
                            <SelectItem value="persuasive">Persuasive</SelectItem>
                            <SelectItem value="narrative">Narrative</SelectItem>
                            <SelectItem value="descriptive">Descriptive</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

              </Form>
              {formState.error && (
                <p className="text-sm font-medium text-destructive">{formState.error}</p>
              )}
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Generated Content</CardTitle>
              <CardDescription>Review and copy the AI-generated text.</CardDescription>
            </div>
            {formState.data && (
              <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                <Copy className="h-5 w-5" />
                <span className="sr-only">Copy content</span>
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex-grow">
            <Textarea
              readOnly
              value={formState.data || 'Generated content will appear here...'}
              className="h-full resize-none bg-background"
              rows={15}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
