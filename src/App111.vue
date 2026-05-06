<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import taotaoGif from "./assets/taotao.gif";
import mianmianGif from "./assets/mianmian.gif";
import niniGif from "./assets/nini.gif";

const electronAPI = window.electronAPI;
const isMac = /Mac|iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent);
const isWindows = /Windows/.test(navigator.userAgent);

const currentPet = ref("桃桃");
const showSelector = ref(false);
const isDragging = ref(false);
const dragOffset = ref({ x: 0, y: 0 });
const petAssets = { 桃桃: taotaoGif, 棉棉: mianmianGif, 妮妮: niniGif };
const displayImage = computed(() => petAssets[currentPet.value]);

// 处理点击：弹出菜单
const handlePetClick = (e) => {
  e.stopPropagation();
  // 如果正在拖动中，不触发点击事件
  if (isDragging.value) {
    isDragging.value = false;
    setIgnore(true);
    return;
  }
  showSelector.value = !showSelector.value;
};

// 开始拖动
const startDrag = (e) => {
  // 如果点击的是菜单项，不触发拖动
  if (e.target.closest(".menu-item")) {
    return;
  }

  isDragging.value = true;
  setIgnore(false);

  // 获取窗口当前位置
  electronAPI?.getCurrentPosition().then((pos) => {
    dragOffset.value = {
      startX: e.screenX,
      startY: e.screenY,
      windowX: pos[0],
      windowY: pos[1],
    };
  });

  document.addEventListener("mousemove", drag);
  document.addEventListener("mouseup", stopDrag);

  e.preventDefault();
};

// 拖动中
const drag = (e) => {
  if (isDragging.value && dragOffset.value.windowX !== undefined) {
    // Mac 使用 screen 坐标更准确
    const deltaX = e.screenX - dragOffset.value.startX;
    const deltaY = e.screenY - dragOffset.value.startY;

    // 计算窗口新位置
    const newX = dragOffset.value.windowX + deltaX;
    const newY = dragOffset.value.windowY + deltaY;

    // 移动窗口
    electronAPI?.moveWindow({ x: newX, y: newY });
  }
};

// 停止拖动
const stopDrag = () => {
  isDragging.value = false;
  setIgnore(true);
  document.removeEventListener("mousemove", drag);
  document.removeEventListener("mouseup", stopDrag);
};

// 核心：鼠标在宠物身上时，不穿透；离开宠物时，穿透
const setIgnore = (ignore) => {
  // ignore 为 true 时：点击穿透窗口，点到桌面
  // ignore 为 false 时：点击落在窗口上，可以拖拽和点按钮
  electronAPI?.("set-ignore-mouse-events", ignore, { forward: true });
};

// 初始化
onMounted(() => {
  setIgnore(true);
});

// 组件卸载时清理
onBeforeUnmount(() => {
  document.removeEventListener("mousemove", drag);
  document.removeEventListener("mouseup", stopDrag);
});
</script>

<template>
  <!-- 整个窗口默认穿透 -->
  <div class="stage" @mouseleave="showSelector = false">
    <div class="draggable-pet">
      <!-- 宠物图片 - 跨平台拖拽 -->
      <div
        class="pet-container"
        :class="{
          'mac-drag': isMac,
          'windows-drag': isWindows,
        }"
        @mousedown="startDrag"
        @click="handlePetClick"
        @mouseenter="setIgnore(false)"
      >
        <img :src="displayImage" class="pet-img" />
      </div>

      <!-- 选择菜单 -->
      <Transition name="pop">
        <div v-if="showSelector" class="menu-bar" @click.stop>
          <div
            v-for="name in ['桃桃', '棉棉', '妮妮']"
            :key="name"
            :class="['menu-item', { active: currentPet === name }]"
            @click="
              currentPet = name;
              showSelector = false;
            "
          >
            {{ name }}
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style>
/* 彻底透明，不留任何痕迹 */
:root {
  background: transparent !important;
}
html,
body {
  background: transparent !important;
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

/* 跨平台优化 */
* {
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
}

/* 消除滚动条和选中文本 */
*::-webkit-scrollbar {
  display: none;
}

* {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

.stage {
  width: 300px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.draggable-pet {
  width: 220px;
  height: 220px;
  position: relative;
  pointer-events: none;
}

.pet-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
  cursor: grab;
}

/* Windows 特殊的拖拽处理 */
.windows-drag {
  /* Windows 需要明确的拖拽区域 */
}

.pet-img {
  width: 180px;
  height: 180px;
  object-fit: contain;
  -webkit-user-drag: none;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.menu-bar {
  position: absolute;
  bottom: -10px;
  display: flex;
  gap: 8px;
  background: rgba(255, 255, 255, 0.95);
  padding: 8px 12px;
  border-radius: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  pointer-events: auto;
  user-select: none;
}

.menu-item {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  cursor: pointer;
  background: white;
  border: 1px solid #ddd;
  color: #333;
  transition: all 0.2s;
  -webkit-font-smoothing: antialiased;
}

.menu-item.active {
  background: #333;
  color: white;
  border-color: #333;
}

.menu-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.pop-enter-active,
.pop-leave-active {
  transition: all 0.2s ease;
}
.pop-enter-from,
.pop-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

/* 特定平台优化 */
@media (-webkit-min-device-pixel-ratio: 2) {
  /* Retina 屏幕优化 */
  .pet-img {
    -webkit-font-smoothing: antialiased;
  }
}

/* Windows 特定样式 */
.windows-drag .pet-img {
  cursor: move;
}

/* 防止图片拖拽 */
img {
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
}
</style>
