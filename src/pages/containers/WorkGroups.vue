<template>
  <WorkGroupsPresentation
    :work-group-list="displayWorkGroups"
    :search-keyword="searchKeyword"
    @update:search-keyword="searchKeyword = $event"
    @search="onSearch"
    @clear="onClear"
  />
</template>

<script setup lang="ts">
  import { ref, onMounted } from "vue";
  import { storeToRefs } from "pinia";
  import { useWorkGroupsStore } from "@/store/workGroups";
  import WorkGroupsPresentation from "@/pages/presentations/WorkGroups.vue";
  import type { WorkGroup } from "@/domain/workGroups";

  const store = useWorkGroupsStore();
  const { workGroups } = storeToRefs(store);

  const searchKeyword = ref("");
  const displayWorkGroups = ref<WorkGroup[]>([]);

  const filterWorkGroups = (keyword: string): WorkGroup[] => {
    if (!keyword) {
      return workGroups.value;
    }
    const query = keyword.toLowerCase();
    return workGroups.value.filter(
      (wg) =>
        wg.name.toLowerCase().includes(query) ||
        wg.department.toLowerCase().includes(query),
    );
  };

  const onSearch = () => {
    displayWorkGroups.value = filterWorkGroups(searchKeyword.value);
  };

  const onClear = () => {
    searchKeyword.value = "";
    displayWorkGroups.value = workGroups.value;
  };

  onMounted(async () => {
    await store.getWorkGroupsList();
    displayWorkGroups.value = workGroups.value;
  });
</script>
