<script setup>
import { ref, computed } from "vue";
import taotaoGif from "./assets/taotao.gif";
import mianmianGif from "./assets/mianmian.gif";
import niniGif from "./assets/nini.gif";

const isMac = /Mac|iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent);
const electronAPI = window.electronAPI;

const currentPet = ref("桃桃");
const showSelector = ref(false);
const isHovered = ref(false);

const petAssets = { 桃桃: taotaoGif, 棉棉: mianmianGif, 妮妮: niniGif };
const displayImage = computed(() => petAssets[currentPet.value]);

// 鼠标进入：允许点击
const handleMouseEnter = () => {
  isHovered.value = true;
  electronAPI?.setIgnoreMouseEvents(false);
};

// 鼠标离开：恢复点击穿透
const handleMouseLeave = () => {
  isHovered.value = false;
  showSelector.value = false;
  electronAPI?.setIgnoreMouseEvents(true, { forward: true });
};

// 点击宠物：显示/隐藏切换菜单
const handlePetClick = (e) => {
  e.stopPropagation();
  showSelector.value = !showSelector.value;
};
</script>

<template>
  <div
    class="window-container"
    :class="{ 'sys-mac': isMac, 'sys-win': !isMac }"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <!-- 顶部功能区：仅悬停显示，且背景全透明 -->
    <div class="top-bar" v-show="isHovered">
      <div class="controls">
        <span class="dot close"></span>
        <span class="dot min"></span>
      </div>
      <div class="drag-zone"></div>
    </div>

    <!-- 宠物主体：无背景 -->
    <div class="pet-action-area" @click="handlePetClick">
      <img :src="displayImage" class="pet-view" />
    </div>

    <!-- 切换菜单：横向排列 -->
    <Transition name="pop">
      <div v-if="showSelector" class="horizontal-menu">
        <div
          v-for="name in ['桃桃', '棉棉', '妮妮']"
          :key="name"
          class="menu-btn"
          :class="{ active: currentPet === name }"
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
</template>

<style>
/* 核心：全透明重置 */
:root {
  background: transparent !important;
}
html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  background: transparent !important;
  overflow: hidden;
}

.window-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  /* 去掉任何 background */
  background: transparent !important;
}

/* 顶部栏排版 */
.top-bar {
  height: 30px;
  display: flex;
  align-items: center;
  padding: 0 10px;
  -webkit-app-region: drag; /* 允许拖拽整个窗口 */
  background: transparent;
}

/* Mac 按钮左对齐，Win 按钮右对齐 */
.sys-mac .top-bar {
  flex-direction: row;
}
.sys-win .top-bar {
  flex-direction: row-reverse;
}

.controls {
  display: flex;
  gap: 6px;
  -webkit-app-region: no-drag; /* 按钮不能被拖拽干扰 */
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}
.dot.close {
  background: #ff5f56;
}
.dot.min {
  background: #ffbd2e;
}

.drag-zone {
  flex: 1;
  height: 100%;
}

/* 宠物展示 */
.pet-action-area {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  -webkit-app-region: no-drag;
}

.pet-view {
  width: 160px;
  height: 160px;
  object-fit: contain;
}

/* 切换菜单：强制横向排列，不换行 */
.horizontal-menu {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: row; /* 横向布局 */
  gap: 6px;
  background: rgba(255, 255, 255, 0.9);
  padding: 8px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  -webkit-app-region: no-drag;
  z-index: 100;
}

.menu-btn {
  padding: 4px 12px;
  font-size: 13px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  color: #333;
  white-space: nowrap; /* 禁止文字竖着排 */
}

.menu-btn.active {
  background: #333;
  color: white;
  border-color: #333;
}

/* 动画效果 */
.pop-enter-active,
.pop-leave-active {
  transition: all 0.2s ease;
}
.pop-enter-from,
.pop-leave-to {
  opacity: 0;
  transform: translate(-50%, 10px);
}
</style>
