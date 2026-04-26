<template>
  <!-- 简易折线图：使用 SVG 实现，兼容小程序/H5/App -->
  <view class="trend-chart">
    <!-- X 轴标签 -->
    <view class="trend-chart__labels">
      <text
        v-for="(item, i) in data"
        :key="i"
        class="trend-chart__label"
        :class="{ 'trend-chart__label--active': i === activeIndex }"
      >
        {{ item.label }}
      </text>
    </view>

    <!-- SVG 折线图 -->
    <view class="trend-chart__svg-wrap">
      <svg
        :width="svgWidth"
        :height="svgHeight"
        :viewBox="`0 0 ${svgWidth} ${svgHeight}`"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- 背景参考线 -->
        <line
          v-for="i in 4"
          :key="'grid-' + i"
          :x1="0"
          :y1="(svgHeight / 4) * i"
          :x2="svgWidth"
          :y2="(svgHeight / 4) * i"
          stroke="#EFEFF4"
          stroke-width="1"
        />

        <!-- 填充区域 -->
        <path
          v-if="fillPath"
          :d="fillPath"
          fill="url(#pinkGradient)"
          opacity="0.25"
        />

        <!-- 渐变定义 -->
        <defs>
          <linearGradient id="pinkGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FF6B95" />
            <stop offset="100%" stop-color="#FF8FB1" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#FF6B95" />
            <stop offset="100%" stop-color="#FF8FB1" />
          </linearGradient>
        </defs>

        <!-- 折线 -->
        <polyline
          v-if="points.length"
          :points="pointsStr"
          fill="none"
          stroke="url(#lineGradient)"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <!-- 数据点 -->
        <circle
          v-for="(pt, i) in points"
          :key="'pt-' + i"
          :cx="pt.x"
          :cy="pt.y"
          :r="i === activeIndex ? 6 : 3.5"
          :fill="i === activeIndex ? '#FF5C8A' : '#FFFFFF'"
          :stroke="i === activeIndex ? '#FF5C8A' : '#FF8FB1'"
          stroke-width="2"
        />

        <!-- 当前点数值标签 -->
        <text
          v-if="points[activeIndex]"
          :x="points[activeIndex].x"
          :y="points[activeIndex].y - 14"
          text-anchor="middle"
          font-size="18"
          font-weight="600"
          fill="#FF5C8A"
        >
          {{ data[activeIndex].value }}
        </text>
      </svg>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // 数据数组：[{ label: '周一', value: 53.2 }, ...]
  data: { type: Array, default: () => [] },
  // 当前激活的数据点索引
  activeIndex: { type: Number, default: -1 },
  svgWidth: { type: Number, default: 600 },
  svgHeight: { type: Number, default: 160 }
})

// 计算归一化后的坐标点
const points = computed(() => {
  if (!props.data.length) return []
  const values = props.data.map(d => d.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const paddingV = 30 // 顶部/底部留白（像素）
  const paddingH = 20 // 左右留白

  return props.data.map((d, i) => {
    const x = paddingH + (i / (props.data.length - 1 || 1)) * (props.svgWidth - paddingH * 2)
    const y = props.svgHeight - paddingV - ((d.value - min) / range) * (props.svgHeight - paddingV * 2)
    return { x: Math.round(x), y: Math.round(y) }
  })
})

const pointsStr = computed(() => points.value.map(p => `${p.x},${p.y}`).join(' '))

// 填充区域路径（折线 + 底部闭合）
const fillPath = computed(() => {
  if (points.value.length < 2) return ''
  const pts = points.value
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
  const close = `L${pts[pts.length - 1].x},${props.svgHeight} L${pts[0].x},${props.svgHeight} Z`
  return `${line} ${close}`
})
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.trend-chart {
  width: 100%;

  &__labels {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8rpx;
    padding: 0 4rpx;
  }

  &__label {
    font-size: 20rpx;
    color: $color-text-hint;
    text-align: center;
    flex: 1;

    &--active {
      color: $color-primary;
      font-weight: 600;
    }
  }

  &__svg-wrap {
    width: 100%;
    overflow: hidden;

    svg {
      width: 100%;
      height: auto;
    }
  }
}
</style>
