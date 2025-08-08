import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { ScrollArea } from '../ui/scroll-area';

type TPopupModalProps = {
  onConfirm?: () => void;
  loading?: boolean;
  renderModal: (onClose: () => void) => React.ReactNode;
  buttonText?: string;
  buttonVariant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  buttonSize?: 'default' | 'sm' | 'lg' | 'icon';
  buttonClassName?: string;
};

export default function PopupModal({ 
  renderModal, 
  buttonText = "Add New",
  buttonVariant = "default",
  buttonSize = "default",
  buttonClassName = ""
}: TPopupModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const onClose = () => setIsOpen(false);

  return (
    <>
      <Button 
        className={`text-xs md:text-sm ${buttonClassName}`}
        onClick={() => setIsOpen(true)}
        variant={buttonVariant}
        size={buttonSize}
      >
        <Plus className="w-4 h-4 mr-2" /> {buttonText}
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        className="!bg-background !p-0 max-w-4xl w-full mx-auto"
      >
        <ScrollArea className="max-h-[85vh]">
          <div className="p-6">
            {renderModal(onClose)}
          </div>
        </ScrollArea>
      </Modal>
    </>
  );
}
