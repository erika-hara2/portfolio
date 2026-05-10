<script setup lang="ts">
  import type { Memo } from "../domain/memo/types";

  defineProps<{
    memos: Memo[];
    selectedId: string | null;
  }>();

  const emit = defineEmits<{
    select: [id: string];
  }>();

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();

    if (isToday) {
      return date.toLocaleTimeString("ja-JP", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    return date.toLocaleDateString("ja-JP", { month: "short", day: "numeric" });
  };

  const getPreview = (content: string): string => {
    const text = content.trim() || "メモなし";
    return text.length > 30 ? text.slice(0, 30) + "..." : text;
  };
</script>

<template>
  <ul>
    <li
      v-for="memo in memos"
      :key="memo.id"
      @click="emit('select', memo.id)"
      :class="[
        'px-3 py-2 cursor-pointer border-b border-gray-200',
        memo.id === selectedId ? 'bg-yellow-100' : 'hover:bg-gray-100',
      ]"
    >
      <div class="font-medium text-sm text-gray-800 truncate">
        {{ memo.title || "新規メモ" }}
      </div>
      <div class="flex items-center gap-2 mt-1">
        <span class="text-xs text-gray-500">{{
          formatDate(memo.updatedAt)
        }}</span>
        <span class="text-xs text-gray-400 truncate">{{
          getPreview(memo.content)
        }}</span>
      </div>
    </li>
    <li
      v-if="memos.length === 0"
      class="px-3 py-4 text-center text-gray-400 text-sm"
    >
      メモがありません
    </li>
  </ul>
</template>
