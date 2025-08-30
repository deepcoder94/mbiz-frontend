'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PencilSquareIcon, TrashIcon } from '@/assets/icons';
import { Button } from '@/components/ui-elements/button';
import ConfirmDialog from '@/components/ui-elements/ConfirmDialog';
import axios from 'axios';
import toast from 'react-hot-toast';

interface ProdctActionsProps {
  id: number;
}

export function ProductActions({ id }: ProdctActionsProps) {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleEdit = () => {
    router.push(`/products/${id}/edit`);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await axios.delete(`http://localhost/mbizi/api/products/${id}`);
      toast.success('Product deleted successfully!');
      router.refresh()
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Failed to delete product.');
    } finally {
      setIsDeleting(false);
      setIsDialogOpen(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-end gap-x-3.5">
        <Button
          label="Edit"
          variant="primary"
          size="small"
          icon={<PencilSquareIcon />}
          onClick={handleEdit}
        />
        <Button
          label="Delete"
          variant="danger"
          size="small"
          icon={<TrashIcon />}
          onClick={() => setIsDialogOpen(true)}
          disabled={isDeleting}
        />
      </div>

      <ConfirmDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={handleDelete}
        title="Delete Product"
        message="Are you sure you want to delete this products? This action cannot be undone."
      />
    </>
  );
}
