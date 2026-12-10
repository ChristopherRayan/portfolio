'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FileUpload } from '@/components/admin/FileUpload';

type Item = {
  _id?: string; title: string; slug: string; kind: 'award' | 'event' | 'certification' | 'press';
  award?: string; event: string; organiser?: string; date: string; location?: string; prize?: string;
  summary: string; body?: string; project?: string; featured: boolean;
  images: { url: string; caption?: string }[]; sources: { label: string; url: string }[];
};

const empty: Item = { title: '', slug: '', kind: 'award', event: '', date: new Date().toISOString().slice(0, 10), summary: '', featured: true, images: [], sources: [] };
const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function request(url: string, method: string, data?: unknown) {
  const res = await fetch(url, { method, headers: data ? { 'Content-Type': 'application/json' } : undefined, body: data ? JSON.stringify(data) : undefined });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || 'Request failed');
  return body;
}

export default function AdminRecognitionPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Item | null>(null);
  const { data: items = [], isLoading } = useQuery<Item[]>({
    queryKey: ['admin-recognition'],
    queryFn: () => fetch('/api/achievements', { cache: 'no-store' }).then(res => (res.ok ? res.json() : [])),
  });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['admin-recognition'] });

  const save = useMutation({
    mutationFn: (item: Item) => request(item._id ? `/api/achievements/${item._id}` : '/api/achievements', item._id ? 'PUT' : 'POST', item),
    onSuccess: async () => { await refresh(); setEditing(null); toast.success('Saved'); },
    onError: (error: Error) => toast.error(error.message),
  });
  const remove = useMutation({
    mutationFn: (id: string) => request(`/api/achievements/${id}`, 'DELETE'),
    onSuccess: async () => { await refresh(); toast.success('Deleted'); },
    onError: (error: Error) => toast.error(error.message),
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Recognition</h1>
          <p className="mt-1 text-muted-foreground">Awards, competitions and events, shown on the home page and at /recognition.</p>
        </div>
        <Button onClick={() => setEditing({ ...empty })}><Plus className="h-4 w-4" />Add entry</Button>
      </div>

      {isLoading ? <p className="text-muted-foreground">Loading…</p> : items.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          No entries yet. Run <code className="font-mono">npm run seed:recognition</code> to import the existing awards, or add one.
        </div>
      ) : (
        <ul className="divide-y rounded-xl border bg-card">
          {items.map(item => (
            <li key={item._id} className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="truncate font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.event} · {format(new Date(item.date), 'd MMM yyyy')} · {item.images.length} photos{item.featured ? '' : ' · hidden from home'}</p>
              </div>
              <div className="flex shrink-0 gap-1">
                <Button variant="ghost" size="icon" aria-label={`Edit ${item.title}`} onClick={() => setEditing({ ...item, date: new Date(item.date).toISOString().slice(0, 10) })}><Pencil className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" aria-label={`Delete ${item.title}`} onClick={() => item._id && confirm(`Delete “${item.title}”?`) && remove.mutate(item._id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={!!editing} onOpenChange={open => !open && setEditing(null)}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader><DialogTitle>{editing?._id ? 'Edit entry' : 'Add entry'}</DialogTitle></DialogHeader>
          {editing && <RecognitionForm value={editing} onChange={setEditing} onSubmit={() => save.mutate(editing)} saving={save.isPending} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function RecognitionForm({ value, onChange, onSubmit, saving }: { value: Item; onChange: (item: Item) => void; onSubmit: () => void; saving: boolean }) {
  const set = <K extends keyof Item>(key: K, v: Item[K]) => onChange({ ...value, [key]: v });
  const field = (key: keyof Item, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="space-y-1.5">
      <Label htmlFor={`f-${key}`}>{label}</Label>
      <Input id={`f-${key}`} value={(value[key] as string) || ''} onChange={e => set(key, e.target.value as never)} {...props} />
    </div>
  );
  return (
    <form className="space-y-5" onSubmit={e => { e.preventDefault(); onSubmit(); }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="f-title">Title</Label>
          <Input id="f-title" required value={value.title} onChange={e => onChange({ ...value, title: e.target.value, slug: value._id ? value.slug : slugify(e.target.value) })} />
        </div>
        {field('slug', 'URL slug', { required: true })}
        <div className="space-y-1.5">
          <Label htmlFor="f-kind">Type</Label>
          <select id="f-kind" value={value.kind} onChange={e => set('kind', e.target.value as Item['kind'])} className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm">
            <option value="award">Award</option><option value="event">Event</option><option value="certification">Certification</option><option value="press">Press</option>
          </select>
        </div>
        {field('event', 'Event', { required: true })}
        {field('award', 'Recognition (e.g. Best Innovator)')}
        {field('organiser', 'Organised by')}
        {field('date', 'Date', { type: 'date', required: true })}
        {field('location', 'Venue')}
        {field('prize', 'Prize')}
        {field('project', 'Related project slug (e.g. msambizi)')}
        <label className="flex items-center gap-2 self-end pb-2 text-sm">
          <input type="checkbox" checked={value.featured} onChange={e => set('featured', e.target.checked)} /> Show on home page
        </label>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="f-summary">Summary</Label>
        <Textarea id="f-summary" required rows={2} value={value.summary} onChange={e => set('summary', e.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="f-body">Story (blank line between paragraphs)</Label>
        <Textarea id="f-body" rows={6} value={value.body || ''} onChange={e => set('body', e.target.value)} />
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">Photos (the first is the cover)</legend>
        {value.images.map((image, i) => (
          <div key={i} className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.url} alt="" className="h-14 w-20 shrink-0 rounded object-cover" />
            <Input aria-label={`Caption for photo ${i + 1}`} placeholder="Caption" value={image.caption || ''} onChange={e => set('images', value.images.map((img, j) => (j === i ? { ...img, caption: e.target.value } : img)))} />
            <Button type="button" variant="ghost" size="icon" aria-label="Remove photo" onClick={() => set('images', value.images.filter((_, j) => j !== i))}><X className="h-4 w-4" /></Button>
          </div>
        ))}
        <FileUpload value="" onChange={url => set('images', [...value.images, { url, caption: '' }])} onRemove={() => undefined} />
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">Coverage links</legend>
        {value.sources.map((source, i) => (
          <div key={i} className="flex gap-2">
            <Input aria-label="Source name" placeholder="Source name" value={source.label} onChange={e => set('sources', value.sources.map((s, j) => (j === i ? { ...s, label: e.target.value } : s)))} />
            <Input aria-label="Source URL" placeholder="https://…" type="url" value={source.url} onChange={e => set('sources', value.sources.map((s, j) => (j === i ? { ...s, url: e.target.value } : s)))} />
            <Button type="button" variant="ghost" size="icon" aria-label="Remove link" onClick={() => set('sources', value.sources.filter((_, j) => j !== i))}><X className="h-4 w-4" /></Button>
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={() => set('sources', [...value.sources, { label: '', url: '' }])}><Plus className="h-4 w-4" />Add link</Button>
      </fieldset>

      <div className="flex justify-end border-t pt-5">
        <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save'}</Button>
      </div>
    </form>
  );
}
