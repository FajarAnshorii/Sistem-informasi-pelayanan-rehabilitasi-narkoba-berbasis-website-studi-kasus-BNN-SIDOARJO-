'use client'

import { useTransition } from 'react'

interface DeleteButtonProps {
  onDelete: () => Promise<void>
}

export default function DeleteButton({ onDelete }: DeleteButtonProps) {
  const [isPending, startTransition] = useTransition()

  const handleConfirm = () => {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      startTransition(async () => {
        try {
          await onDelete()
        } catch (error) {
          alert('Gagal menghapus data: ' + (error instanceof Error ? error.message : String(error)))
        }
      })
    }
  }

  return (
    <button
      type="button"
      className="w-full btn-danger text-center"
      disabled={isPending}
      onClick={handleConfirm}
    >
      {isPending ? 'Menghapus...' : 'Hapus Data'}
    </button>
  )
}
