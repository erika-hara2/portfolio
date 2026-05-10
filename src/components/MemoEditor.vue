<script setup lang="ts">
  import { ref, watch } from "vue";
  import type { Memo } from "../domain/memo/types";

  const props = defineProps<{
    memo: Memo;
  }>();

  const emit = defineEmits<{
    update: [data: { title: string; content: string }];
  }>();

  const title = ref(props.memo.title);
  const content = ref(props.memo.content);

  // メモが切り替わったら値を更新
  watch(
    () => props.memo.id,
    () => {
      title.value = props.memo.title;
      content.value = props.memo.content;
    },
  );

  // 入力時に自動保存
  let saveTimeout: ReturnType<typeof setTimeout>;
  const handleInput = () => {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      emit("update", { title: title.value, content: content.value });
    }, 300);
  };
</script>

<template>
  <div class="h-full flex flex-col p-4">
    <!-- タイトル -->
    <input
      v-model="title"
      @input="handleInput"
      type="text"
      placeholder="タイトル"
      class="text-xl font-bold border-0 border-b border-gray-200 pb-2 mb-4 focus:outline-none focus:border-yellow-500 bg-transparent"
    />
    <!-- 本文 -->
    <textarea
      v-model="content"
      @input="handleInput"
      placeholder="メモを入力..."
      class="flex-1 resize-none border-0 focus:outline-none bg-transparent text-gray-700 leading-relaxed"
    />
  </div>
</template>
