import { useState } from 'react';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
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
import { mockPrices, Price } from '../../data/mockData';
import { toast } from 'sonner';

export function AdminPrices() {
  const { t } = useLanguage();
  const [prices, setPrices] = useState<Price[]>(mockPrices);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPrice, setEditingPrice] = useState<Price | null>(null);

  const handleEdit = (price: Price) => {
    setEditingPrice(price);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm(t('language') === 'en' ? 'Delete this price?' : 'Supprimer ce tarif?')) {
      setPrices(prices.filter(p => p.id !== id));
      toast.success(t('language') === 'en' ? 'Price deleted' : 'Tarif supprimé');
    }
  };

  const handleSave = () => {
    // In production, this would save to backend
    toast.success(t('language') === 'en' ? 'Price saved' : 'Tarif sauvegardé');
    setIsDialogOpen(false);
    setEditingPrice(null);
  };

  const handleAddNew = () => {
    setEditingPrice({
      id: Date.now().toString(),
      serviceKey: 'New Service',
      startingPrice: '0',
      currency: 'CAD',
    });
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('admin.menu.prices')}
          </h1>
          <p className="text-muted-foreground">
            {t('language') === 'en' 
              ? 'Manage service pricing' 
              : 'Gérer les tarifs des services'}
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
              <TableHead>{t('language') === 'en' ? 'Service' : 'Service'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Starting Price' : 'Prix de Départ'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Currency' : 'Devise'}</TableHead>
              <TableHead className="text-right">{t('language') === 'en' ? 'Actions' : 'Actions'}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {prices.map((price) => (
              <TableRow key={price.id}>
                <TableCell className="font-medium">{t(price.serviceKey)}</TableCell>
                <TableCell>
                  <span className="text-xl font-bold text-primary">${price.startingPrice}</span>
                </TableCell>
                <TableCell>
                  <span className="text-muted-foreground">{price.currency}</span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(price)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(price.id)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingPrice?.id && prices.find(p => p.id === editingPrice.id)
                ? t('admin.action.edit')
                : t('admin.action.add')} {t('language') === 'en' ? 'Price' : 'Tarif'}
            </DialogTitle>
          </DialogHeader>
          {editingPrice && (
            <div className="space-y-4 py-4">
              <div>
                <Label>{t('language') === 'en' ? 'Service Key' : 'Clé du service'}</Label>
                <Input
                  value={editingPrice.serviceKey}
                  onChange={(e) => setEditingPrice({ ...editingPrice, serviceKey: e.target.value })}
                  className="mt-1.5"
                  placeholder="prices.screen.title"
                />
              </div>
              <div>
                <Label>{t('language') === 'en' ? 'Starting Price' : 'Prix de départ'}</Label>
                <Input
                  type="number"
                  value={editingPrice.startingPrice}
                  onChange={(e) => setEditingPrice({ ...editingPrice, startingPrice: e.target.value })}
                  className="mt-1.5"
                  placeholder="79"
                />
              </div>
              <div>
                <Label>{t('language') === 'en' ? 'Currency' : 'Devise'}</Label>
                <Input
                  value={editingPrice.currency}
                  onChange={(e) => setEditingPrice({ ...editingPrice, currency: e.target.value })}
                  className="mt-1.5"
                  placeholder="CAD"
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
