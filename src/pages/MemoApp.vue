<template>
  <div class="h-screen flex flex-col bg-gray-100">
    <!-- ツールバー -->
    <header
      class="bg-gray-200 border-b border-gray-300 px-4 py-2 flex items-center gap-2"
    >
      <h1 class="text-sm font-semibold text-gray-700 mr-4">📝 メモ帳</h1>
      <button
        @click="handleCreate"
        class="p-2 hover:bg-gray-300 rounded transition"
        title="新規メモ"
      >
        ✏️
      </button>
      <button
        @click="handleDelete"
        :disabled="!selectedId"
        :class="[
          'p-2 rounded transition',
          selectedId ? 'hover:bg-gray-300' : 'opacity-30 cursor-not-allowed',
        ]"
        title="削除"
      >
        🗑️
      </button>
    </header>

    <!-- メインコンテンツ -->
    <div class="flex-1 flex overflow-hidden">
      <!-- サイドバー（メモ一覧） -->
      <aside class="w-64 bg-gray-50 border-r border-gray-300 overflow-y-auto">
        <MemoSidebar
          :memos="sortedMemos"
          :selected-id="selectedId"
          @select="handleSelect"
        />
      </aside>

      <!-- エディタ -->
      <main class="flex-1 overflow-y-auto">
        <MemoEditor
          v-if="selectedMemo"
          :memo="selectedMemo"
          @update="handleUpdate"
        />
        <div
          v-else
          class="h-full flex items-center justify-center text-gray-400"
        >
          メモを選択するか、新規作成してください
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed } from "vue";
  import { useMemo } from "../composables/useMemo";
  import MemoSidebar from "../components/MemoSidebar.vue";
  import MemoEditor from "../components/MemoEditor.vue";

  const { getAll, create, update, remove } = useMemo();

  const selectedId = ref<string | null>(null);

  const sortedMemos = computed(() => getAll());

  const selectedMemo = computed(() => {
    if (!selectedId.value) return null;
    return sortedMemos.value.find((m) => m.id === selectedId.value) || null;
  });

  // 新規作成
  const handleCreate = () => {
    const newMemo = create({ title: "", content: "" });
    selectedId.value = newMemo.id;
  };

  // 選択
  const handleSelect = (id: string) => {
    selectedId.value = id;
  };

  // 更新（自動保存）
  const handleUpdate = (data: { title: string; content: string }) => {
    if (selectedId.value) {
      update(selectedId.value, data);
    }
  };

  // 削除
  const handleDelete = () => {
    if (!selectedId.value) return;
    if (confirm("このメモを削除しますか？")) {
      remove(selectedId.value);
      // 次のメモを選択
      const remaining = getAll();
      selectedId.value =
        remaining.length > 0 ? (remaining[0]?.id ?? null) : null;
    }
  };
</script>
