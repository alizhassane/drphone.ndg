import { useState } from 'react';
import { Pencil, Trash2, Plus } from 'lucide-react';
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
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { mockFAQs, FAQ } from '../../data/mockData';
import { toast } from 'sonner';

export function AdminFAQ() {
  const { t, language } = useLanguage();
  const [faqs, setFaqs] = useState<FAQ[]>(mockFAQs);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingFAQ, setEditingFAQ] = useState<FAQ | null>(null);

  const handleEdit = (faq: FAQ) => {
    setEditingFAQ(faq);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm(t('language') === 'en' ? 'Delete this FAQ?' : 'Supprimer cette FAQ?')) {
      setFaqs(faqs.filter(f => f.id !== id));
      toast.success(t('language') === 'en' ? 'FAQ deleted' : 'FAQ supprimée');
    }
  };

  const handleSave = () => {
    toast.success(t('language') === 'en' ? 'FAQ saved' : 'FAQ sauvegardée');
    setIsDialogOpen(false);
    setEditingFAQ(null);
  };

  const handleAddNew = () => {
    setEditingFAQ({
      id: Date.now().toString(),
      question: { en: '', fr: '' },
      answer: { en: '', fr: '' },
      active: true,
    });
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('admin.menu.faq')}
          </h1>
          <p className="text-muted-foreground">
            {t('language') === 'en' 
              ? 'Manage frequently asked questions' 
              : 'Gérer les questions fréquentes'}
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
              <TableHead>{t('language') === 'en' ? 'Question' : 'Question'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Answer' : 'Réponse'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Status' : 'Statut'}</TableHead>
              <TableHead className="text-right">{t('language') === 'en' ? 'Actions' : 'Actions'}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {faqs.map((faq) => (
              <TableRow key={faq.id}>
                <TableCell className="font-medium max-w-xs">
                  <p className="truncate">{faq.question[language]}</p>
                </TableCell>
                <TableCell className="max-w-md">
                  <p className="text-sm text-muted-foreground truncate">
                    {faq.answer[language]}
                  </p>
                </TableCell>
                <TableCell>
                  <Badge variant={faq.active ? 'default' : 'secondary'}>
                    {faq.active ? t('admin.status.active') : t('admin.status.inactive')}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(faq)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(faq.id)}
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
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingFAQ?.id && faqs.find(f => f.id === editingFAQ.id)
                ? t('admin.action.edit')
                : t('admin.action.add')} FAQ
            </DialogTitle>
          </DialogHeader>
          {editingFAQ && (
            <div className="space-y-4 py-4">
              <div>
                <Label>{t('language') === 'en' ? 'Question (English)' : 'Question (Anglais)'}</Label>
                <Input
                  value={editingFAQ.question.en}
                  onChange={(e) => setEditingFAQ({ 
                    ...editingFAQ, 
                    question: { ...editingFAQ.question, en: e.target.value }
                  })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>{t('language') === 'en' ? 'Question (French)' : 'Question (Français)'}</Label>
                <Input
                  value={editingFAQ.question.fr}
                  onChange={(e) => setEditingFAQ({ 
                    ...editingFAQ, 
                    question: { ...editingFAQ.question, fr: e.target.value }
                  })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>{t('language') === 'en' ? 'Answer (English)' : 'Réponse (Anglais)'}</Label>
                <Textarea
                  value={editingFAQ.answer.en}
                  onChange={(e) => setEditingFAQ({ 
                    ...editingFAQ, 
                    answer: { ...editingFAQ.answer, en: e.target.value }
                  })}
                  rows={4}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>{t('language') === 'en' ? 'Answer (French)' : 'Réponse (Français)'}</Label>
                <Textarea
                  value={editingFAQ.answer.fr}
                  onChange={(e) => setEditingFAQ({ 
                    ...editingFAQ, 
                    answer: { ...editingFAQ.answer, fr: e.target.value }
                  })}
                  rows={4}
                  className="mt-1.5"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label>{t('admin.status.active')}</Label>
                <Switch
                  checked={editingFAQ.active}
                  onCheckedChange={(checked) => setEditingFAQ({ ...editingFAQ, active: checked })}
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
