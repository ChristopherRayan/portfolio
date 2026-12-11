'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { toast } from 'sonner';
import { useSearchParams } from 'next/navigation';

import { Paperclip, X, Loader2 } from 'lucide-react';
import { contactSchema } from '@/lib/validations';

// Use shared schema
const formSchema = contactSchema;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const searchParams = useSearchParams();

  const form = useForm<z.input<typeof formSchema>, unknown, z.output<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      attachments: [],
    },
  });

  // Auto-fill form from URL parameters
  useEffect(() => {
    const serviceName = searchParams.get('service');
    const subjectParam = searchParams.get('subject');

    if (subjectParam) {
      form.setValue('subject', subjectParam);
    }

    if (serviceName) {
      // If we have a service name but no message yet, pre-fill the message
      const currentMessage = form.getValues('message');
      if (!currentMessage) {
        form.setValue('message', `I would like to inquire about your ${serviceName} service.`);
      }
    }
  }, [searchParams, form]);

  const attachments = form.watch('attachments') || [];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    if (attachments.length + files.length > 5) {
      toast.error('You can only attach up to 5 files');
      e.target.value = '';
      return;
    }

    const allowedTypes = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/gif']);
    if (Array.from(files).some(file => file.size > 10 * 1024 * 1024 || !allowedTypes.has(file.type))) {
      toast.error('Choose a PDF, JPEG, PNG, WebP, or GIF no larger than 10 MB.');
      e.target.value = '';
      return;
    }
    setIsUploading(true);
    const newAttachments = [...attachments];

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Upload failed');
            newAttachments.push({
                url: data.secure_url,
                name: file.name
            });
        } catch (error) {
            toast.error(error instanceof Error ? error.message : `Failed to upload ${file.name}`);
        }
    }

    form.setValue('attachments', newAttachments);
    setIsUploading(false);
    // Reset file input
    e.target.value = '';
  };

  const removeAttachment = (index: number) => {
    const newAttachments = [...attachments];
    newAttachments.splice(index, 1);
    form.setValue('attachments', newAttachments);
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to send message. Please try again.');

      toast.success('Thanks — your message is on its way. I’ll reply by email.');
      form.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="rounded-lg border border-border bg-card shadow-card p-6 sm:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} aria-busy={isSubmitting || isUploading} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input autoComplete="name" placeholder="Jane Banda" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" autoComplete="email" placeholder="jane@company.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <FormControl>
                      <Input placeholder="A project, a role, or a question" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <textarea
                        className="flex min-h-[160px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs md:text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="A few lines about what you have in mind…"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-4">
                <FormLabel className="flex items-center gap-2">
                  <Paperclip className="h-4 w-4" />
                  Attachments (optional, up to 5)
                </FormLabel>

                <p id="attachment-help" className="text-xs leading-relaxed text-muted-foreground">PDF, JPEG, PNG, WebP or GIF. Up to 10 MB per file.</p>
                <div className="flex flex-wrap gap-2">
                    {attachments.map((file, index) => (
                        <div key={index} className="flex items-center gap-2 bg-muted/50 px-3 py-1 rounded-full text-xs border">
                            <span className="truncate max-w-[150px]">{file.name}</span>
                            <button
                                type="button"
                                onClick={() => removeAttachment(index)}
                                className="text-muted-foreground hover:text-destructive transition-colors"
                                aria-label={`Remove ${file.name}`}
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                    {attachments.length < 5 && (
                        <div className="relative">
                            <Input
                                type="file"
                                multiple
                                onChange={handleFileChange}
                                className="sr-only peer"
                                aria-describedby="attachment-help"
                                id="file-upload"
                                accept=".pdf,.jpg,.jpeg,.png,.webp,.gif"
                                disabled={isUploading}
                            />
                            <label
                                htmlFor="file-upload"
                                className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-3 py-1 rounded-full text-xs border border-primary/20 cursor-pointer transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-ring peer-focus-visible:outline-offset-4"
                            >
                                {isUploading ? (
                                    <Loader2 className="h-3 w-3 animate-spin" />
                                ) : (
                                    <Paperclip className="h-3 w-3" />
                                )}
                                {isUploading ? 'Uploading...' : 'Add File'}
                            </label>
                        </div>
                    )}
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting || isUploading}>
                {isSubmitting ? <><Loader2 className="animate-spin" aria-hidden="true" />Sending…</> : 'Send message'}
              </Button>
            </form>
          </Form>
    </div>
  );
}
