<template>
  <!-- 通用卡片容器，支持自定义圆角、内边距、背景色 -->
  <view
    class="base-card"
    :class="[`base-card--${size}`, { 'base-card--pink': pink }]"
    :style="customStyle"
    @click="$emit('click')"
  >
    <slot />
  </view>
</template>

<script setup>
// 通用卡片组件
defineProps({
  // 卡片尺寸：large（大圆角24rpx）| small（小圆角18rpx）
  size: { type: String, default: 'large' },
  // 是否使用柔粉背景
  pink: { type: Boolean, default: false },
  // 自定义样式
  customStyle: { type: String, default: '' }
})
defineEmits(['click'])
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.base-card {
  background: $color-card;
  box-shadow: $shadow-card;
  padding: $spacing-card-inner;
  margin-bottom: $spacing-module;

  &--large {
    border-radius: $radius-large;
  }

  &--small {
    border-radius: $radius-medium;
  }

  &--pink {
    background: $color-pink-bg;
    box-shadow: none;
  }
}
</style>
