'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PencilSquareIcon, TrashIcon } from '@/assets/icons';
import { Button } from '@/components/ui-elements/button';
import ConfirmDialog from '@/components/ui-elements/ConfirmDialog';
import axios from 'axios';
import toast from 'react-hot-toast';

interface CustomerActionsProps {
  id: number;
}

export function CustomerActions({ id }: CustomerActionsProps) {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleEdit = () => {
    router.push(`/customers/${id}/edit`);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await axios.delete(`http://localhost/mbizi/api/customers/${id}`);
      toast.success('Customer deleted successfully!');
      router.refresh()
    } catch (error) {
      console.error('Error deleting customer:', error);
      toast.error('Failed to delete customer.');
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
        title="Delete Customer"
        message="Are you sure you want to delete this customer? This action cannot be undone."
      />
    </>
  );
}
