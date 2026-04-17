<script setup lang="ts">
import { ref, watch, onMounted } from "vue";
import type { Folder } from "../types/folder";
import FolderTree from "../components/FolderTree.vue";

const folders = ref<any[]>([]);
const selectedFolder = ref<number | null>(null);
const search = ref("");
const searchResults = ref<any[]>([]);
const expandedFolders = ref<number[]>([]);

const fetchFolders = async () => {
  const res = await fetch("http://localhost:3000/api/v1/folders");

  const data = await res.json();

  folders.value = buildTree(data);
};

const selectFolder = (folder: any) => {
  selectedFolder.value = folder;
  search.value = "";

  const path = findFolderPath(folders.value, folder.id);

  if (path) {
    expandedFolders.value = path;
  }
};

const buildTree = (folders: Folder[]) => {
  const map = new Map<number, any>();
  const roots: any[] = [];

  folders.forEach((folder) => {
    map.set(folder.id, {
      ...folder,
      children: [],
    });
  });

  folders.forEach((folder) => {
    if (folder.parent_id === null) {
      roots.push(map.get(folder.id));
    } else {
      map.get(folder.parent_id)?.children.push(map.get(folder.id));
    }
  });

  return roots;
};

const searchFolders = (folders: any[], keyword: string) => {
  let results: any[] = [];

  folders.forEach((folder) => {
    if (folder.name.toLowerCase().includes(keyword.toLowerCase())) {
      results.push(folder);
    }

    if (folder.children?.length) {
      results = results.concat(searchFolders(folder.children, keyword));
    }
  });

  return results;
};

const findFolderPath = (
  folders: any[],
  targetId: number,
  path: number[] = [],
): number[] | null => {
  for (const folder of folders) {
    const newPath = [...path, folder.id];

    if (folder.id === targetId) {
      return newPath;
    }

    if (folder.children?.length) {
      const result = findFolderPath(folder.children, targetId, newPath);

      if (result) return result;
    }
  }

  return null;
};

watch(search, (value) => {
  if (!value) {
    searchResults.value = [];
    return;
  }

  searchResults.value = searchFolders(folders.value, value);
});

onMounted(() => {
  fetchFolders();
});
</script>

<template>
  <div class="explorer">
    <div class="left">
      <div class="left-header">📁 Folders</div>
      <FolderTree
        v-for="folder in folders"
        :key="folder.id"
        :folder="folder"
        :selected="selectedFolder?.id"
        :expanded="expandedFolders"
        @select="selectFolder"
      />
    </div>

    <div class="right">
      <div class="search-container">
        <input
          v-model="search"
          placeholder="🔍 Search folders..."
          class="search"
        />
      </div>

      <div class="right-header">
        {{ selectedFolder?.name || "Select a folder" }}
      </div>

      <div class="right-content">
        <template v-if="search">
          <div
            v-for="folder in searchResults"
            :key="folder.id"
            class="folder-card"
            @click="selectFolder(folder)"
          >
            📁 {{ folder.name }}
          </div>

          <div v-if="!searchResults.length" class="empty">
            <div style="font-size: 48px; margin-bottom: 12px">🔍</div>
            No folders found matching "{{ search }}"
          </div>
        </template>

        <template v-else-if="selectedFolder?.children?.length">
          <div
            v-for="folder in selectedFolder?.children"
            :key="folder.id"
            class="folder-card"
            @click="selectFolder(folder)"
          >
            📁 {{ folder.name }}
          </div>
        </template>

        <template v-else>
          <div class="empty">
            <div style="font-size: 48px; margin-bottom: 12px">📁</div>
            No subfolders
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.explorer {
  display: flex;
  height: 100vh;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu",
    "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif;
  background: #f8f9fa;
  overflow: hidden;
}

.left {
  width: 280px;
  background: white;
  border-right: 1px solid #e0e0e0;
  padding: 16px 0;
  overflow-y: auto;
  overflow-x: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.left-header {
  padding: 0 16px 12px;
  font-weight: 700;
  font-size: 13px;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 8px;
  flex-shrink: 0;
}

.left::-webkit-scrollbar {
  width: 8px;
}

.left::-webkit-scrollbar-track {
  background: transparent;
}

.left::-webkit-scrollbar-thumb {
  background: #d0d0d0;
  border-radius: 4px;
}

.left::-webkit-scrollbar-thumb:hover {
  background: #b0b0b0;
}

.right {
  flex: 1;
  padding: 24px 32px;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f8f9fa;
  user-select: none;
}

.right::-webkit-scrollbar {
  width: 8px;
}

.right::-webkit-scrollbar-track {
  background: transparent;
}

.right::-webkit-scrollbar-thumb {
  background: #d0d0d0;
  border-radius: 4px;
}

.right::-webkit-scrollbar-thumb:hover {
  background: #b0b0b0;
}

.search-container {
  margin-bottom: 24px;
  display: flex;
}

.search {
  width: 100%;
  max-width: 360px;
  padding: 10px 14px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: white;
  font-size: 14px;
  color: #333;
  transition: all 0.3s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.search::placeholder {
  color: #999;
}

.search:focus {
  outline: none;
  border-color: #4f46e5;
  box-shadow: 0 2px 8px rgba(79, 70, 229, 0.15);
}

.right-header {
  font-weight: 600;
  margin-bottom: 20px;
  font-size: 20px;
  color: #1a1a1a;
  display: flex;
  align-items: center;
  gap: 8px;
}

.right-header::before {
  content: "📁";
  font-size: 24px;
}

.right-content {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 16px;
}

.folder-card {
  padding: 14px;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  cursor: pointer;
  background: white;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.folder-card:hover {
  background: white;
  border-color: #4f46e5;
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.15);
  transform: translateY(-2px);
}

.folder-card:active {
  transform: translateY(0);
}

.empty {
  grid-column: 1 / -1;
  padding: 40px 20px;
  text-align: center;
  color: #999;
  font-size: 14px;
}
</style>
