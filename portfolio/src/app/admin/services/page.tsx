'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { 
  Plus, 
  Pencil, 
  Trash2, 
  ChevronUp, 
  ChevronDown,
} from 'lucide-react';
import { toast } from 'sonner';
import { ServiceForm } from '@/components/admin/ServiceForm';
import { getIconComponent } from '@/lib/iconMap';
import { IServiceData } from '@/types/service';

export default function AdminServicesPage() {
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IServiceData | null>(null);

  const { data: services = [], isLoading } = useQuery<IServiceData[]>({
    queryKey: ['admin-services'],
    queryFn: () => fetch('/api/services', { cache: 'no-store' }).then(res => res.json()),
  });

  const request = async (url: string, method: string, data?: unknown) => {
    const res = await fetch(url, {
      method,
      headers: data ? { 'Content-Type': 'application/json' } : undefined,
      body: data ? JSON.stringify(data) : undefined,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Unknown server error' }));
      throw new Error(err.error || 'Request failed');
    }
    return method === 'DELETE' ? null : res.json();
  };
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['admin-services'] });

  const saveMutation = useMutation({
    mutationFn: ({ id, data }: { id?: string; data: Partial<IServiceData> }) =>
      request(id ? `/api/services/${id}` : '/api/services', id ? 'PUT' : 'POST', data),
    onSuccess: async (_, { id }) => {
      await refresh();
      setIsFormOpen(false);
      setEditingItem(null);
      toast.success(id ? 'Service updated' : 'Service created');
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => request(`/api/services/${id}`, 'DELETE'),
    onSuccess: async () => { await refresh(); toast.success('Service deleted'); },
    onError: (error: Error) => toast.error(error.message),
  });

  const handleDelete = (id?: string) => {
    if (id && confirm('Delete this service?')) deleteMutation.mutate(id);
  };
  const handleReorder = (item: IServiceData, direction: 'up' | 'down') =>
    saveMutation.mutate({ id: item._id, data: { ...item, order: item.order + (direction === 'up' ? -1 : 1) } });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Services</h1>
          <p className="mt-1 text-muted-foreground">Shown in the “What I do” section of the home page. Title, tagline and icon are displayed.</p>
        </div>
        <Button onClick={() => { setEditingItem(null); setIsFormOpen(true); }}>
          <Plus className="h-4 w-4" />Add service
        </Button>
      </div>

      <ServicesTable
        data={services}
        onEdit={(item: IServiceData) => { setEditingItem(item); setIsFormOpen(true); }}
        onDelete={handleDelete}
        onReorder={handleReorder}
        isLoading={isLoading}
      />

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit service' : 'Add service'}</DialogTitle>
          </DialogHeader>
          <ServiceForm
            initialData={editingItem}
            onSubmit={(data: Partial<IServiceData>) => saveMutation.mutate({ id: editingItem?._id, data })}
            isLoading={saveMutation.isPending}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ServicesTable({ data, onEdit, onDelete, onReorder, isLoading }: {
  data: IServiceData[];
  onEdit: (item: IServiceData) => void;
  onDelete: (id?: string) => void;
  onReorder: (item: IServiceData, direction: 'up' | 'down') => void;
  isLoading: boolean;
}) {
  if (isLoading) return <div className="text-center py-10">Loading services...</div>;
  const sorted = [...data].sort((a, b) => a.order - b.order);
  
  return (
    <div className="rounded-md border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[80px]">Order</TableHead>
            <TableHead>Icon</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Tagline</TableHead>
            <TableHead>Pricing</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((service: IServiceData) => (
            <TableRow key={service._id} className={!service.active ? 'opacity-50' : ''}>
              <TableCell>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onReorder(service, 'up')}>
                    <ChevronUp className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onReorder(service, 'down')}>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
              <TableCell>
                {(() => {
                  const Icon = getIconComponent(service.icon);
                  return <Icon className="w-5 h-5" />;
                })()}
              </TableCell>
              <TableCell className="font-medium">{service.title}</TableCell>
              <TableCell className="max-w-[200px] truncate">{service.shortDesc}</TableCell>
              <TableCell>{service.pricing}</TableCell>
              <TableCell>
                <span className={`px-2 py-1 rounded-full text-xs ${service.active ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                  {service.active ? 'Active' : 'Inactive'}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" onClick={() => onEdit(service)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => onDelete(service._id)}>
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
