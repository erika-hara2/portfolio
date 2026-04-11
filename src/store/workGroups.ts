import { ref } from "vue";
import { defineStore } from "pinia";
import type { WorkGroup } from "@/domain/workGroups";
import { workGroupsResponseInitialize } from "@/domain/workGroups";

export const useWorkGroupsStore = defineStore("workGroups", () => {
  const workGroups = ref<WorkGroup[]>(
    workGroupsResponseInitialize().workGroups,
  );

  // モックデータ（本来はAPIから取得）
  async function getWorkGroupsList() {
    workGroups.value = [
      { id: 1, department: "開発チーム", name: "山田太郎" },
      { id: 2, department: "営業チーム", name: "山田花子" },
    ];
  }

  return { workGroups, getWorkGroupsList };
});
