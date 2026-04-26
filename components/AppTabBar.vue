<template>
  <!-- 自定义底部 TabBar，固定在底部，所有页面复用 -->
  <view class="tab-bar" :style="{ paddingBottom: safeBottom + 'px' }">
    <view
      v-for="tab in tabs"
      :key="tab.path"
      class="tab-bar__item"
      :class="{ 'tab-bar__item--active': currentPath === tab.path }"
      @click="switchTab(tab)"
    >
      <!-- Tab 图标（使用 SVG 内嵌方式，兼容所有平台） -->
      <view class="tab-bar__icon">
        <!-- 首页图标 -->
        <svg v-if="tab.icon === 'home'" width="48" height="48" viewBox="0 0 48 48" fill="none">
          <path
            d="M6 20L24 6L42 20V42H30V30H18V42H6V20Z"
            :fill="currentPath === tab.path ? '#FF5C8A' : '#B8B8C2'"
          />
        </svg>
        <!-- 计划图标 -->
        <svg v-else-if="tab.icon === 'plan'" width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="36" rx="4"
            :stroke="currentPath === tab.path ? '#FF5C8A' : '#B8B8C2'"
            stroke-width="3" fill="none"
          />
          <line x1="16" y1="18" x2="32" y2="18"
            :stroke="currentPath === tab.path ? '#FF5C8A' : '#B8B8C2'"
            stroke-width="2.5" stroke-linecap="round"
          />
          <line x1="16" y1="26" x2="28" y2="26"
            :stroke="currentPath === tab.path ? '#FF5C8A' : '#B8B8C2'"
            stroke-width="2.5" stroke-linecap="round"
          />
          <line x1="16" y1="34" x2="24" y2="34"
            :stroke="currentPath === tab.path ? '#FF5C8A' : '#B8B8C2'"
            stroke-width="2.5" stroke-linecap="round"
          />
        </svg>
        <!-- 记录图标（加号圆圈） -->
        <svg v-else-if="tab.icon === 'record'" width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle
            cx="24" cy="24" r="18"
            :fill="currentPath === tab.path ? '#FF5C8A' : '#B8B8C2'"
          />
          <line x1="24" y1="15" x2="24" y2="33" stroke="white" stroke-width="3" stroke-linecap="round"/>
          <line x1="15" y1="24" x2="33" y2="24" stroke="white" stroke-width="3" stroke-linecap="round"/>
        </svg>
        <!-- 数据图标（柱状图） -->
        <svg v-else-if="tab.icon === 'data'" width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="28" width="8" height="14" rx="2"
            :fill="currentPath === tab.path ? '#FF5C8A' : '#B8B8C2'"
          />
          <rect x="20" y="18" width="8" height="24" rx="2"
            :fill="currentPath === tab.path ? '#FF8FB1' : '#CFCFDC'"
          />
          <rect x="32" y="10" width="8" height="32" rx="2"
            :fill="currentPath === tab.path ? '#FF5C8A' : '#B8B8C2'"
          />
        </svg>
        <!-- 我的图标（人物） -->
        <svg v-else-if="tab.icon === 'profile'" width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="16" r="8"
            :fill="currentPath === tab.path ? '#FF5C8A' : '#B8B8C2'"
          />
          <path d="M8 42C8 33.163 15.163 26 24 26C32.837 26 40 33.163 40 42"
            :stroke="currentPath === tab.path ? '#FF5C8A' : '#B8B8C2'"
            stroke-width="3" stroke-linecap="round" fill="none"
          />
        </svg>
      </view>
      <text class="tab-bar__text">{{ tab.name }}</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  // 当前激活的页面路径（不含前缀 /，如 'pages/home/index'）
  current: { type: String, default: 'pages/home/index' }
})

// Tab 配置
const tabs = [
  { name: '首页', path: 'pages/home/index', icon: 'home' },
  { name: '计划', path: 'pages/plan/index', icon: 'plan' },
  { name: '记录', path: 'pages/record/index', icon: 'record' },
  { name: '数据', path: 'pages/data/index', icon: 'data' },
  { name: '我的', path: 'pages/profile/index', icon: 'profile' }
]

const currentPath = ref(props.current)

// 底部安全区适配（iPhone X 及以上）
const safeBottom = ref(0)
onMounted(() => {
  // #ifdef MP-WEIXIN
  const systemInfo = uni.getSystemInfoSync()
  safeBottom.value = systemInfo.safeAreaInsets?.bottom || 0
  // #endif
})

// 切换 Tab
function switchTab(tab) {
  if (currentPath.value === tab.path) return
  currentPath.value = tab.path
  uni.switchTab({ url: '/' + tab.path })
}
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: $tab-bar-height;
  background: $color-card;
  display: flex;
  align-items: center;
  border-top: 1px solid $color-border;
  // 毛玻璃效果（部分平台支持）
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  z-index: 100;

  &__item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4rpx;
    padding-bottom: 4rpx;
    transition: opacity 0.15s;

    &:active {
      opacity: 0.7;
    }

    &--active .tab-bar__text {
      color: $color-tab-active;
      font-weight: 600;
    }
  }

  &__icon {
    width: 48rpx;
    height: 48rpx;
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      width: 100%;
      height: 100%;
    }
  }

  &__text {
    font-size: 20rpx;
    color: $color-tab-inactive;
    line-height: 1;
  }
}
</style>
