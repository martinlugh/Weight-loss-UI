<template>
  <!-- 任务列表项：支持点击切换完成状态 -->
  <view
    class="task-item"
    :class="{ 'task-item--done': task.done }"
    @click="$emit('toggle', task.id)"
  >
    <!-- 左侧勾选圆圈 -->
    <view class="task-item__check" :class="{ 'task-item__check--done': task.done }">
      <text v-if="task.done" class="task-item__tick">✓</text>
    </view>

    <!-- 任务内容 -->
    <view class="task-item__content">
      <text class="task-item__title" :class="{ 'task-item__title--done': task.done }">
        {{ task.title }}
      </text>
      <text v-if="task.desc" class="task-item__desc">{{ task.desc }}</text>
    </view>

    <!-- 右侧标签 -->
    <view v-if="task.tag" class="task-item__tag" :style="{ background: tagBg, color: tagColor }">
      {{ task.tag }}
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true
    // 结构：{ id, title, desc?, tag?, tagType?, done }
  }
})
defineEmits(['toggle'])

// 标签颜色映射
const tagColorMap = {
  diet: { bg: 'rgba(255,92,138,0.12)', color: '#FF5C8A' },
  exercise: { bg: 'rgba(52,199,89,0.12)', color: '#34C759' },
  water: { bg: 'rgba(107,168,255,0.12)', color: '#6BA8FF' },
  sleep: { bg: 'rgba(142,124,255,0.12)', color: '#8E7CFF' },
  default: { bg: '#EFEFF4', color: '#A0A0A0' }
}

const tagBg = computed(() => (tagColorMap[props.task.tagType] || tagColorMap.default).bg)
const tagColor = computed(() => (tagColorMap[props.task.tagType] || tagColorMap.default).color)
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.task-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 20rpx 0;
  border-bottom: 1px solid $color-border;
  transition: opacity 0.2s;

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  &:first-child {
    padding-top: 0;
  }

  &:active {
    opacity: 0.7;
  }

  &--done {
    opacity: 0.6;
  }

  &__check {
    width: 44rpx;
    height: 44rpx;
    border-radius: 50%;
    border: 2px solid #EFEFF4;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;

    &--done {
      background: linear-gradient(135deg, #FF6B95, #FF8FB1);
      border-color: transparent;
    }
  }

  &__tick {
    color: #FFFFFF;
    font-size: 24rpx;
    font-weight: 700;
  }

  &__content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4rpx;
  }

  &__title {
    font-size: 28rpx;
    color: $color-text-primary;
    font-weight: 500;
    transition: all 0.2s;

    &--done {
      text-decoration: line-through;
      color: $color-text-hint;
    }
  }

  &__desc {
    font-size: 22rpx;
    color: $color-text-hint;
  }

  &__tag {
    font-size: 20rpx;
    padding: 6rpx 16rpx;
    border-radius: $radius-full;
    flex-shrink: 0;
    font-weight: 500;
  }
}
</style>
