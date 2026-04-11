<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">ワークグループ一覧</h2>

    <!-- 検索コントロール -->
    <div class="mb-4 flex items-center gap-4">
      <input
        type="text"
        :value="searchKeyword"
        placeholder="名前または所属で検索..."
        class="w-64 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        @input="
          $emit(
            'update:searchKeyword',
            ($event.target as HTMLInputElement).value,
          )
        "
      />
      <button
        type="button"
        class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        @click="$emit('search')"
      >
        検索
      </button>
      <button
        type="button"
        class="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
        @click="$emit('clear')"
      >
        クリア
      </button>
    </div>

    <!-- テーブル -->
    <table class="table-fixed border border-gray-300">
      <thead>
        <tr class="bg-gray-100 border-b border-gray-300">
          <th class="text-left py-3 px-4 font-semibold text-gray-700 w-16">
            ID
          </th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700 w-48">
            所属
          </th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700 w-48">
            名前
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="wg in workGroupList"
          :key="wg.id"
          class="border-b border-gray-200"
        >
          <td class="py-3 px-4 text-gray-800">{{ wg.id }}</td>
          <td class="py-3 px-4 text-gray-800">{{ wg.department }}</td>
          <td class="py-3 px-4 text-gray-800">{{ wg.name }}</td>
        </tr>
        <tr v-if="workGroupList.length === 0">
          <td colspan="3" class="py-8 text-center text-gray-500">
            該当するデータがありません
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
  import type { WorkGroup } from "@/domain/workGroups";

  defineProps<{
    workGroupList: WorkGroup[];
    searchKeyword: string;
  }>();

  defineEmits<{
    "update:searchKeyword": [value: string];
    search: [];
    clear: [];
  }>();
</script>
