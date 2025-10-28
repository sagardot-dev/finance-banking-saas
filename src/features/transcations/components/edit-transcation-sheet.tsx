"use client";
import React, { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { UseConfirm } from "@/hooks/use-confirm";
import { Skeleton } from "@/components/ui/skeleton";
import { insertTransactionSchema } from "@/db/schema";
import { useOpenTranscations } from "../hooks/use-open-transcations";
import { useTransaction } from "../api/use-get-transcation";
import { useEditTranscation } from "../api/use-edit-transaction ";
import { TranscationForm } from "./transcations-form";
import { useDeleteTransaction } from "../api/use-delete-transcation";
import * as z from "zod";
import { useCreateCategory } from "@/features/categories/api/use-create-category";
import { useGetCategories } from "@/features/categories/api/use-get-categories";
import { useCreateAccount } from "@/features/accounts/api/use-create-accont";
import { useGetAcconts } from "@/features/accounts/api/use-get-accounts";
import { convertMiliToAmount } from "@/lib/utils";

const formSchema = insertTransactionSchema.omit({
  id: true,
});

type FormValue = z.input<typeof formSchema>;

export const EditTranscationSheet = () => {
  const [ConfirmDailog, confirm] = UseConfirm(
    "Are you sure?",
    "You ar eabout to delete the data!"
  );
  const [mouthed, setMounted] = useState(false);
  const { isOpen, onClose, onOpen, id } = useOpenTranscations();

  const transactionQuery = useTransaction(id);
  const isLoading = transactionQuery.isLoading;
  const editMutation = useEditTranscation(id);
  const deleteMutation = useDeleteTransaction(id);
  const isPending = editMutation.isPending || deleteMutation.isPending;
  const defaultValue = transactionQuery.data
    ? {
        accountId: transactionQuery.data.accountId ?? "",
        categoryId: transactionQuery.data.categoryId ?? "",
        amount: convertMiliToAmount(
          Number(transactionQuery.data.amount)
        ).toString(),

        date: transactionQuery.data.date
          ? new Date(transactionQuery.data.date)
          : new Date(),
        payee: transactionQuery.data.payee ?? "",
        note: transactionQuery.data.notes ?? "",
      }
    : {
        accountId: "",
        categoryId: "",
        amount: "",
        date: new Date(),
        payee: "",
        note: "",
      };

  const onSubmit = (values: FormValue) => {
    console.log(values);
    editMutation.mutate(values, {
      onSuccess: () => {
        onClose();
      },
    });
  };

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

  const categoryMutation = useCreateCategory();
  const categoryQuery = useGetCategories();
  const onCreateCategory = (name: string) =>
    categoryMutation.mutate({
      name,
    });

  const categoryOptions = (categoryQuery.data ?? []).map((cat) => ({
    label: cat.name,
    value: cat.id,
  }));

  const accountMutation = useCreateAccount();
  const accountQuery = useGetAcconts();
  const onCreateAccount = (name: string) =>
    accountMutation.mutate({
      name,
    });

  const accountOptions = (accountQuery.data ?? []).map((cat) => ({
    label: cat.name,
    value: cat.id,
  }));

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mouthed) return null;

  return (
    <>
      <ConfirmDailog />
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent className="w-[400px] sm:w-[540px]">
          <SheetHeader className=" flex flex-col items-center">
            <SheetTitle>Edit Account</SheetTitle>
            <SheetDescription className="pb-3 text-center">
              Edit Transcation details!
            </SheetDescription>
            <div className=" px-2 pt-4 pb-4 border border-accent-foreground/10 rounded-md w-full">
              <div className=" gap-3 p-2 w-full">
                {isLoading ? (
                  <div className=" flex flex-col justify-center -tracking-normal">
                    <div className="space-y-5">
                      <Skeleton className=" max-w-20 h-5" />
                      <Skeleton className=" w-full h-8" />
                      <div className=" space-y-2 pt-2">
                        <Skeleton className=" w-full h-9" />
                        <Skeleton className=" w-full h-9" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <TranscationForm
                      id={id}
                      defaultValues={defaultValue}
                      onDelete={onDelete}
                      onSubmit={onSubmit}
                      disable={isPending}
                      onCreateAccount={onCreateAccount}
                      accountOptions={accountOptions}
                      onCreateCategory={onCreateCategory}
                      categoryOptions={categoryOptions}
                    />
                  </>
                )}
              </div>
            </div>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  );
};
