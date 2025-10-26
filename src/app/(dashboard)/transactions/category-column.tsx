"use client";

import { useOpenCategories } from "@/features/categories/hooks/use-open-categories";
import { useOpenTranscations } from "@/features/transcations/hooks/use-open-transcations";
import React from "react";

type Props = {
  id: string;
  category: string | null;
  categoryId: string;
};

export const CategoryColumn = ({ id, category, categoryId }: Props) => {
  const { onOpen: onOpenCategory } = useOpenCategories();
  const { onOpen: onOpenTranscation } = useOpenTranscations();

  const onClick = () => {
    if (categoryId) {
      onOpenCategory(categoryId);
    } else {
      onOpenTranscation(id);
    }
  };
  return (
    <div
      onClick={onClick}
      className=" flex items-center cursor-pointer hover:underline"
    >
      {category}
    </div>
  );
};
