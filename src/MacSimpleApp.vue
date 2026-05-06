<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import taotaoGif from "./assets/taotao.gif";
import mianmianGif from "./assets/mianmian.gif";
import niniGif from "./assets/nini.gif";

const electronAPI = window.electronAPI;

const currentPet = ref("桃桃");
const showSelector = ref(false);
const isDragging = ref(false);
const dragOffset = ref({ x: 0, y: 0, winX: 0, winY: 0 });
const petAssets = { 桃桃: taotaoGif, 棉棉: mianmianGif, 妮妮: niniGif };
const displayImage = computed(() => petAssets[currentPet.value]);

// 处理点击：弹出菜单
const handlePetClick = (e) => {
  e.stopPropagation();
  showSelector.value = !showSelector.value;
};

// 开始拖动
const startDrag = (e) => {
  // 如果点击的是菜单项，不触发拖动
  if (e.target.closest('.menu-item')) {
    return;
  }

  // 阻止默认行为和冒泡
  e.preventDefault();
  e.stopPropagation();

  isDragging.value = true;
  setIgnore(false);

  // 立即获取窗口位置，不要等待 Promise
  if (electronAPI && electronAPI.getCurrentPosition) {
    electronAPI.getCurrentPosition().then(pos => {
      dragOffset.value = {
        x: e.screenX,
        y: e.screenY,
        winX: pos[0],
        winY: pos[1]
      };
    });
  } else {
    // 如果 API 不可用，使用默认位置
    dragOffset.value = {
      x: e.screenX,
      y: e.screenY,
      winX: 100,
      winY: 100
    };
  }

  document.addEventListener('mousemove', drag);
  document.addEventListener('mouseup', stopDrag);
};

// 拖动中
const drag = (e) => {
  if (isDragging.value && dragOffset.value.winX !== 0) {
    // 计算移动距离
    const deltaX = e.screenX - dragOffset.value.x;
    const deltaY = e.screenY - dragOffset.value.y;

    // 计算新位置
    const newX = dragOffset.value.winX + deltaX;
    const newY = dragOffset.value.winY + deltaY;

    // 移动窗口
    if (electronAPI && electronAPI.moveWindow) {
      electronAPI.moveWindow({ x: newX, y: newY });
    }
  }
};

// 停止拖动
const stopDrag = () => {
  isDragging.value = false;
  setIgnore(true);
  document.removeEventListener('mousemove', drag);
  document.removeEventListener('mouseup', stopDrag);
};

// 设置穿透
const setIgnore = (ignore) => {
  if (electronAPI && electronAPI.setIgnoreMouseEvents) {
    electronAPI.setIgnoreMouseEvents(ignore, { forward: true });
  }
};

// 初始化
onMounted(() => {
  setIgnore(true);
});

// 清理
onBeforeUnmount(() => {
  document.removeEventListener('mousemove', drag);
  document.removeEventListener('mouseup', stopDrag);
});
</script>

<template>
  <div class="stage">
    <div class="pet-container">
      <img
        :src="displayImage"
        class="pet-img"
        @mousedown="startDrag"
        @click="handlePetClick"
        @mouseenter="setIgnore(false)"
      />

      <Transition name="pop">
        <div v-if="showSelector" class="menu-bar">
          <div
            v-for="name in ['桃桃', '棉棉', '妮妮']"
            :key="name"
            :class="['menu-item', { active: currentPet === name }]"
            @click="currentPet = name; showSelector = false"
          >
            {{ name }}
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
}

html, body {
  background: transparent;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.stage {
  width: 300px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pet-container {
  width: 220px;
  height: 220px;
  position: relative;
}

.pet-img {
  width: 180px;
  height: 180px;
  object-fit: contain;
  cursor: grab;
  -webkit-user-drag: none;
  user-select: none;
}

.pet-img:active {
  cursor: grabbing;
}

.menu-bar {
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  background: rgba(255, 255, 255, 0.95);
  padding: 8px 12px;
  border-radius: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  pointer-events: auto;
}

.menu-item {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 14px;
  cursor: pointer;
  background: white;
  border: 1px solid #ddd;
  color: #333;
  transition: all 0.2s;
  white-space: nowrap;
}

.menu-item:hover {
  background: #f0f0f0;
  transform: translateY(-1px);
}

.menu-item.active {
  background: #333;
  color: white;
  border-color: #333;
}

.pop-enter-active,
.pop-leave-active {
  transition: all 0.2s ease;
}
.pop-enter-from,
.pop-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>