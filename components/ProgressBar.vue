<template>
  <!-- 进度条组件，支持多种颜色主题和高度 -->
  <view class="progress-bar">
    <view
      class="progress-bar__track"
      :style="{ height: height + 'rpx', borderRadius: height / 2 + 'rpx' }"
    >
      <view
        class="progress-bar__fill"
        :style="{
          width: clampedPercent + '%',
          height: height + 'rpx',
          borderRadius: height / 2 + 'rpx',
          background: fillColor
        }"
      />
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // 进度值 0-100
  percent: { type: Number, default: 0 },
  // 进度条高度（rpx）
  height: { type: Number, default: 12 },
  // 填充色，默认主色渐变
  color: { type: String, default: 'primary' }
})

// 颜色映射
const colorMap = {
  primary: 'linear-gradient(90deg, #FF6B95, #FF8FB1)',
  success: '#34C759',
  warning: '#FFB340',
  danger: '#FF6B6B',
  sleep: '#8E7CFF',
  water: '#6BA8FF',
  carb: '#FFB340',
  protein: '#FF6B95',
  fat: '#6BA8FF'
}

const fillColor = computed(() => colorMap[props.color] || props.color)

// 限制进度范围 0-100
const clampedPercent = computed(() => Math.min(100, Math.max(0, props.percent)))
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.progress-bar {
  width: 100%;

  &__track {
    width: 100%;
    background: $color-border;
    overflow: hidden;
    position: relative;
  }

  &__fill {
    position: absolute;
    left: 0;
    top: 0;
    transition: width 0.5s ease;
  }
}
</style>
