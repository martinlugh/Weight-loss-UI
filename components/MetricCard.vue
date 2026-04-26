<template>
  <!-- 指标卡片：显示单个数值指标，带图标、标题、数值、单位 -->
  <view class="metric-card" :style="{ background: bgColor }">
    <view class="metric-card__icon">{{ icon }}</view>
    <view class="metric-card__value">
      <text class="metric-card__num" :style="{ color: valueColor }">{{ value }}</text>
      <text class="metric-card__unit">{{ unit }}</text>
    </view>
    <view class="metric-card__label">{{ label }}</view>
    <!-- 可选：趋势标签 -->
    <view v-if="trend" class="metric-card__trend" :class="`metric-card__trend--${trendType}`">
      {{ trend }}
    </view>
  </view>
</template>

<script setup>
defineProps({
  icon: { type: String, default: '' },
  label: { type: String, default: '' },
  value: { type: [String, Number], default: '' },
  unit: { type: String, default: '' },
  // 数值颜色
  valueColor: { type: String, default: '#111111' },
  // 背景色
  bgColor: { type: String, default: '#FFFFFF' },
  // 趋势文字（如 "↓ 0.3"）
  trend: { type: String, default: '' },
  // 趋势类型：up/down/neutral
  trendType: { type: String, default: 'neutral' }
})
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.metric-card {
  border-radius: $radius-medium;
  padding: 24rpx 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
  min-width: 0;
  flex: 1;

  &__icon {
    font-size: 40rpx;
    line-height: 1;
  }

  &__value {
    display: flex;
    align-items: baseline;
    gap: 4rpx;
  }

  &__num {
    font-size: 40rpx;
    font-weight: 700;
    line-height: 1.1;
  }

  &__unit {
    font-size: 22rpx;
    color: $color-text-hint;
  }

  &__label {
    font-size: 22rpx;
    color: $color-text-hint;
    text-align: center;
  }

  &__trend {
    font-size: 20rpx;
    padding: 4rpx 12rpx;
    border-radius: $radius-full;

    &--down {
      color: $color-success;
      background: rgba(52, 199, 89, 0.12);
    }

    &--up {
      color: $color-danger;
      background: rgba(255, 107, 107, 0.12);
    }

    &--neutral {
      color: $color-text-hint;
      background: $color-border;
    }
  }
}
</style>
