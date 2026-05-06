// src/composables/usePet.js
import { ref, reactive, computed } from "vue";

export function usePet() {
  const currentAction = ref({ name: "发呆", file: "" });
  const currentState = ref("free"); // free, play, feed, touch
  const isLocked = ref(false); // 是否正在执行不可打断的交互动画

  const petConfig = reactive({
    free: [
      { name: "发呆", prob: 50, file: "taotao.gif" },
      { name: "伸懒腰", prob: 20, file: "taotao.gif" },
      { name: "走动", prob: 30, file: "taotao.gif" },
    ],
    play: [],
    feed: [],
    touch: [],
  });

  // 核心：加权随机算法
  const triggerRandomFreeAction = () => {
    if (currentState.value !== "free" || isLocked.value) return;

    const totalProb = petConfig.free.reduce((sum, item) => sum + item.prob, 0);
    let random = Math.random() * totalProb;

    for (const action of petConfig.free) {
      if (random < action.prob) {
        currentAction.value = action;
        break;
      }
      random -= action.prob;
    }

    // 随机 5-10 秒切换下一次
    setTimeout(triggerRandomFreeAction, Math.random() * 5000 + 5000);
  };

  // 交互触发：打断当前状态
  const interact = (type, actionName) => {
    currentState.value = type;
    const action = petConfig[type].find((a) => a.name === actionName);
    if (action) {
      currentAction.value = action;
      isLocked.value = true;

      // 模拟动画播放 3 秒后回到自由状态
      setTimeout(() => {
        isLocked.value = false;
        currentState.value = "free";
        triggerRandomFreeAction();
      }, 3000);
    }
  };

  return { currentAction, petConfig, triggerRandomFreeAction, interact };
}
