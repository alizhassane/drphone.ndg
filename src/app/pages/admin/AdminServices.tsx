import { useState } from 'react';
import { Pencil, Trash2, Plus } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { mockServices, Service } from '../../data/mockData';
import { toast } from 'sonner';

export function AdminServices() {
  const { t } = useLanguage();
  const [services, setServices] = useState<Service[]>(mockServices);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm(t('language') === 'en' ? 'Delete this service?' : 'Supprimer ce service?')) {
      setServices(services.filter(s => s.id !== id));
      toast.success(t('language') === 'en' ? 'Service deleted' : 'Service supprimé');
    }
  };

  const handleSave = () => {
    // In production, this would save to backend
    toast.success(t('language') === 'en' ? 'Service saved' : 'Service sauvegardé');
    setIsDialogOpen(false);
    setEditingService(null);
  };

  const handleAddNew = () => {
    setEditingService({
      id: Date.now().toString(),
      icon: 'Smartphone',
      titleKey: 'New Service',
      descKey: 'Service description',
      active: true,
    });
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('admin.menu.services')}
          </h1>
          <p className="text-muted-foreground">
            {t('language') === 'en' 
              ? 'Manage your repair services' 
              : 'Gérer vos services de réparation'}
          </p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="w-4 h-4 mr-2" />
          {t('admin.action.add')}
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('language') === 'en' ? 'Icon' : 'Icône'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Service' : 'Service'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Description' : 'Description'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Status' : 'Statut'}</TableHead>
              <TableHead className="text-right">{t('language') === 'en' ? 'Actions' : 'Actions'}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((service) => {
              const IconComponent = LucideIcons[service.icon as keyof typeof LucideIcons] as React.ComponentType<{ className?: string }>;
              
              return (
                <TableRow key={service.id}>
                  <TableCell>
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-primary" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{t(service.titleKey)}</TableCell>
                  <TableCell className="max-w-md">
                    <p className="text-sm text-muted-foreground truncate">
                      {t(service.descKey)}
                    </p>
                  </TableCell>
                  <TableCell>
                    <Badge variant={service.active ? 'default' : 'secondary'}>
                      {service.active ? t('admin.status.active') : t('admin.status.inactive')}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(service)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(service.id)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingService?.id && services.find(s => s.id === editingService.id)
                ? t('admin.action.edit')
                : t('admin.action.add')} {t('language') === 'en' ? 'Service' : 'Service'}
            </DialogTitle>
          </DialogHeader>
          {editingService && (
            <div className="space-y-4 py-4">
              <div>
                <Label>{t('language') === 'en' ? 'Icon' : 'Icône'}</Label>
                <Input
                  value={editingService.icon}
                  onChange={(e) => setEditingService({ ...editingService, icon: e.target.value })}
                  className="mt-1.5"
                  placeholder="Smartphone"
                />
              </div>
              <div>
                <Label>{t('language') === 'en' ? 'Title Key' : 'Clé du titre'}</Label>
                <Input
                  value={editingService.titleKey}
                  onChange={(e) => setEditingService({ ...editingService, titleKey: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>{t('language') === 'en' ? 'Description Key' : 'Clé de description'}</Label>
                <Input
                  value={editingService.descKey}
                  onChange={(e) => setEditingService({ ...editingService, descKey: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label>{t('admin.status.active')}</Label>
                <Switch
                  checked={editingService.active}
                  onCheckedChange={(checked) => setEditingService({ ...editingService, active: checked })}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              {t('admin.action.cancel')}
            </Button>
            <Button onClick={handleSave}>
              {t('admin.action.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
