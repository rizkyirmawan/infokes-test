<script setup lang="ts">
import { ref, watch } from "vue";
import FolderTree from "./FolderTree.vue";

defineOptions({
  name: "FolderTree",
});

const props = defineProps<{
  folder: any;
  selected?: number | null;
  expanded?: number[];
}>();

const emit = defineEmits(["select"]);

const open = ref(false);

watch(
  () => props.expanded,
  () => {
    if (props.expanded?.includes(props.folder.id)) {
      open.value = true;
    }
  },
  { immediate: true },
);

const toggle = () => {
  open.value = !open.value;
};

const select = () => {
  emit("select", props.folder);
};
</script>

<template>
  <div class="folder">
    <div
      class="folder-item"
      :class="{ selected: folder.id === selected }"
      @click="select"
    >
      <span v-if="folder.children?.length" @click.stop="toggle" class="arrow">
        {{ open ? "▼" : "▶" }}
      </span>

      <span v-else class="arrow-placeholder"></span>

      <span class="folder-icon">
        {{ open ? "📂" : "📁" }}
      </span>

      <span class="folder-name">
        {{ folder.name }}
      </span>
    </div>

    <div v-if="open && folder.children?.length" class="children">
      <FolderTree
        v-for="child in folder.children"
        :key="child.id"
        :folder="child"
        :selected="selected"
        :expanded="expanded"
        @select="$emit('select', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.folder {
  padding: 0 8px;
}

.folder-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  margin: 2px 0;
  cursor: pointer;
  user-select: none;
  border-radius: 6px;
  transition: all 0.2s ease;
  color: #333;
  font-size: 13px;
  font-weight: 500;
}

.folder-item:hover {
  background: #f0f0f0;
  color: #1a1a1a;
}

.folder-item.selected {
  background: #e8e4ff;
  color: #4f46e5;
  font-weight: 600;
}

.folder-item.selected:hover {
  background: #ddd6ff;
}

.arrow {
  width: 16px;
  height: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  transition: transform 0.2s ease;
  color: #666;
}

.arrow:hover {
  color: #4f46e5;
}

.arrow-placeholder {
  width: 16px;
}

.folder-icon {
  cursor: pointer;
  font-size: 14px;
  flex-shrink: 0;
}

.folder-name {
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.children {
  padding-left: 8px;
}
</style>
