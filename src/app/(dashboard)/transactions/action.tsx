"use client";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Edit, MoreVertical, Trash } from "lucide-react";
import { UseConfirm } from "@/hooks/use-confirm";
import { useOpenTranscations } from "@/features/transcations/hooks/use-open-transcations";
import { useDeleteTransaction } from "@/features/transcations/api/use-delete-transcation";
interface Props {
  id: string;
}
export const Actions = ({ id }: Props) => {
  const { onOpen, onClose } = useOpenTranscations();
  const deleteMutation = useDeleteTransaction(id);
  const [ConfirmationDialog, confirm] = UseConfirm(
    "Are you sure?",
    "You are about to delete this data"
  );
  const onDelete = async () => {
    const ok = await confirm();
    if (ok) {
      deleteMutation.mutate(undefined, {
        onSuccess: () => {
          onClose();
        },
      });
    }
  };
  return (
    <>
      <ConfirmationDialog />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant={"ghost"} className=" size-5 p-0">
            <MoreVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Edit Category</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => onOpen(id)}>
            <Edit className=" size-4" /> Edit
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onDelete} variant="destructive">
            <Trash className=" size-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
