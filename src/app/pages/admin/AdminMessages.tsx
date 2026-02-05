import { useState } from 'react';
import { Mail, MailOpen, Trash2, Phone, AtSign } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { mockMessages, Message } from '../../data/mockData';
import { toast } from 'sonner';

export function AdminMessages() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleView = (message: Message) => {
    setSelectedMessage(message);
    setIsDialogOpen(true);
    
    // Mark as read
    if (!message.read) {
      setMessages(messages.map(m => 
        m.id === message.id ? { ...m, read: true } : m
      ));
    }
  };

  const handleDelete = (id: string) => {
    if (confirm(t('language') === 'en' ? 'Delete this message?' : 'Supprimer ce message?')) {
      setMessages(messages.filter(m => m.id !== id));
      toast.success(t('language') === 'en' ? 'Message deleted' : 'Message supprimé');
      if (selectedMessage?.id === id) {
        setIsDialogOpen(false);
        setSelectedMessage(null);
      }
    }
  };

  const handleMarkAsRead = (id: string) => {
    setMessages(messages.map(m => 
      m.id === id ? { ...m, read: true } : m
    ));
  };

  const handleMarkAsUnread = (id: string) => {
    setMessages(messages.map(m => 
      m.id === id ? { ...m, read: false } : m
    ));
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {t('admin.menu.messages')}
        </h1>
        <p className="text-muted-foreground">
          {t('language') === 'en' 
            ? 'View and manage customer messages' 
            : 'Voir et gérer les messages des clients'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-1">
            {t('language') === 'en' ? 'Total Messages' : 'Total des Messages'}
          </p>
          <p className="text-3xl font-bold text-foreground">{messages.length}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-1">
            {t('language') === 'en' ? 'Unread Messages' : 'Messages Non Lus'}
          </p>
          <p className="text-3xl font-bold text-primary">{unreadCount}</p>
        </Card>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12"></TableHead>
              <TableHead>{t('language') === 'en' ? 'Name' : 'Nom'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Contact' : 'Contact'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Message' : 'Message'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Date' : 'Date'}</TableHead>
              <TableHead className="text-right">{t('language') === 'en' ? 'Actions' : 'Actions'}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.map((message) => (
              <TableRow 
                key={message.id}
                className={`cursor-pointer ${!message.read ? 'bg-primary/5' : ''}`}
                onClick={() => handleView(message)}
              >
                <TableCell>
                  {message.read ? (
                    <MailOpen className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <Mail className="w-5 h-5 text-primary" />
                  )}
                </TableCell>
                <TableCell className="font-medium">
                  {message.name}
                  {!message.read && (
                    <Badge variant="default" className="ml-2 text-xs">
                      {t('language') === 'en' ? 'New' : 'Nouveau'}
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-sm">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <AtSign className="w-3 h-3" />
                      <span>{message.email}</span>
                    </div>
                    {message.phone && (
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Phone className="w-3 h-3" />
                        <span>{message.phone}</span>
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell className="max-w-md">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {message.message}
                  </p>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                  {new Date(message.date).toLocaleDateString()}<br />
                  {new Date(message.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                    {message.read ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkAsUnread(message.id);
                        }}
                      >
                        <Mail className="w-4 h-4" />
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkAsRead(message.id);
                        }}
                      >
                        <MailOpen className="w-4 h-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(message.id);
                      }}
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

      {/* Message Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>
              {t('language') === 'en' ? 'Message Details' : 'Détails du Message'}
            </DialogTitle>
          </DialogHeader>
          {selectedMessage && (
            <div className="space-y-4 py-4">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">
                  {t('language') === 'en' ? 'From' : 'De'}
                </h3>
                <p className="font-semibold text-foreground">{selectedMessage.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">
                    {t('language') === 'en' ? 'Email' : 'Courriel'}
                  </h3>
                  <a href={`mailto:${selectedMessage.email}`} className="text-primary hover:underline">
                    {selectedMessage.email}
                  </a>
                </div>
                {selectedMessage.phone && (
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">
                      {t('language') === 'en' ? 'Phone' : 'Téléphone'}
                    </h3>
                    <a href={`tel:${selectedMessage.phone}`} className="text-primary hover:underline">
                      {selectedMessage.phone}
                    </a>
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">
                  {t('language') === 'en' ? 'Date' : 'Date'}
                </h3>
                <p className="text-foreground">
                  {new Date(selectedMessage.date).toLocaleDateString()} {new Date(selectedMessage.date).toLocaleTimeString()}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                  {t('language') === 'en' ? 'Message' : 'Message'}
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  asChild
                  className="flex-1"
                >
                  <a href={`mailto:${selectedMessage.email}`}>
                    {t('language') === 'en' ? 'Reply by Email' : 'Répondre par Courriel'}
                  </a>
                </Button>
                {selectedMessage.phone && (
                  <Button
                    asChild
                    variant="outline"
                    className="flex-1"
                  >
                    <a href={`tel:${selectedMessage.phone}`}>
                      {t('language') === 'en' ? 'Call' : 'Appeler'}
                    </a>
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
