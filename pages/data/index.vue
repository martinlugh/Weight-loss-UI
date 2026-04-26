<template>
  <view class="data">
    <view class="data__status-bar" />

    <!-- 顶部标题 + 周期切换 -->
    <view class="data__header">
      <text class="data__title">数据分析</text>
      <view class="period-tabs">
        <view
          v-for="tab in periodTabs"
          :key="tab.key"
          class="period-tabs__item"
          :class="{ 'period-tabs__item--active': activePeriod === tab.key }"
          @click="switchPeriod(tab.key)"
        >
          <text class="period-tabs__text">{{ tab.label }}</text>
        </view>
      </view>
    </view>

    <scroll-view class="data__scroll" scroll-y enhanced :show-scrollbar="false">
      <view class="data__content">

        <!-- 体重趋势卡 -->
        <BaseCard>
          <view class="card-header">
            <view>
              <text class="card-title">体重趋势</text>
              <text class="card-period-label">{{ periodLabel }}</text>
            </view>
            <view class="weight-badge">
              <text class="weight-badge__down">↓ {{ currentPeriodData.weightChange }}kg</text>
            </view>
          </view>
          <TrendChart
            :data="currentPeriodData.weightData"
            :active-index="currentPeriodData.weightData.length - 1"
            :svg-width="600"
            :svg-height="200"
          />
          <view class="trend-footer">
            <view class="trend-footer__item">
              <text class="trend-footer__label">最高</text>
              <text class="trend-footer__value">{{ currentPeriodData.weightMax }}kg</text>
            </view>
            <view class="trend-footer__item">
              <text class="trend-footer__label">最低</text>
              <text class="trend-footer__value">{{ currentPeriodData.weightMin }}kg</text>
            </view>
            <view class="trend-footer__item">
              <text class="trend-footer__label">均值</text>
              <text class="trend-footer__value">{{ currentPeriodData.weightAvg }}kg</text>
            </view>
          </view>
        </BaseCard>

        <!-- 体脂趋势卡 -->
        <BaseCard>
          <view class="card-header">
            <view>
              <text class="card-title">体脂趋势</text>
              <text class="card-period-label">{{ periodLabel }}</text>
            </view>
            <view class="weight-badge">
              <text class="weight-badge__down">↓ {{ currentPeriodData.fatChange }}%</text>
            </view>
          </view>
          <TrendChart
            :data="currentPeriodData.fatData"
            :active-index="currentPeriodData.fatData.length - 1"
            :svg-width="600"
            :svg-height="180"
          />
        </BaseCard>

        <!-- 数据汇总卡 -->
        <BaseCard>
          <text class="card-title" style="display:block;margin-bottom:20rpx;">数据汇总</text>
          <view class="summary-grid">
            <view v-for="item in currentPeriodData.summary" :key="item.label" class="summary-item">
              <view class="summary-item__icon-wrap" :style="{ background: item.bg }">
                <text class="summary-item__icon">{{ item.icon }}</text>
              </view>
              <text class="summary-item__value" :style="{ color: item.color }">{{ item.value }}</text>
              <text class="summary-item__label">{{ item.label }}</text>
            </view>
          </view>
        </BaseCard>

        <!-- 围度变化卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">围度变化</text>
            <text class="card-subtitle">{{ periodLabel }}</text>
          </view>
          <view class="measure-list">
            <view v-for="m in mockMeasures" :key="m.name" class="measure-item">
              <view class="measure-item__left">
                <text class="measure-item__icon">{{ m.icon }}</text>
                <text class="measure-item__name">{{ m.name }}</text>
              </view>
              <view class="measure-item__right">
                <text class="measure-item__value">{{ m.current }}cm</text>
                <view class="measure-item__change" :class="`measure-item__change--${m.changeType}`">
                  <text>{{ m.change }}</text>
                </view>
              </view>
            </view>
          </view>
        </BaseCard>

        <!-- 六维评分卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">健康六维评分</text>
            <text class="card-subtitle">本{{ periodLabel === '本周' ? '周' : periodLabel === '本月' ? '月' : '年' }}</text>
          </view>

          <!-- 六维雷达（简化为六边形 SVG） -->
          <view class="radar-wrap">
            <svg width="300" height="260" viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
              <!-- 背景六边形（三层） -->
              <polygon
                v-for="level in [1, 0.67, 0.33]"
                :key="'hex-' + level"
                :points="hexPoints(130, 130, 110 * level)"
                fill="none"
                stroke="#EFEFF4"
                stroke-width="1"
              />
              <!-- 数据六边形 -->
              <polygon
                :points="dataHexPoints"
                fill="rgba(255,92,138,0.15)"
                stroke="#FF5C8A"
                stroke-width="2"
                stroke-linejoin="round"
              />
              <!-- 轴线 -->
              <line
                v-for="(p, i) in hexPoints(130, 130, 110).split(' ').map(s => s.split(','))"
                :key="'axis-' + i"
                :x1="130" :y1="130"
                :x2="p[0]" :y2="p[1]"
                stroke="#EFEFF4" stroke-width="1"
              />
              <!-- 数据点 -->
              <circle
                v-for="(p, i) in dataPoints"
                :key="'dp-' + i"
                :cx="p.x" :cy="p.y" r="5"
                fill="#FF5C8A"
              />
            </svg>

            <!-- 六个维度标签 -->
            <view class="radar-labels">
              <view
                v-for="(dim, i) in mockDimensions"
                :key="dim.name"
                class="radar-label"
                :style="radarLabelStyle(i)"
              >
                <text class="radar-label__name">{{ dim.name }}</text>
                <text class="radar-label__score" :style="{ color: dim.color }">{{ dim.score }}</text>
              </view>
            </view>
          </view>
        </BaseCard>

        <!-- AI 解读卡 -->
        <view class="ai-card">
          <view class="ai-card__header">
            <view class="ai-card__icon-wrap">
              <text class="ai-card__icon">🤖</text>
            </view>
            <text class="ai-card__title">AI 数据解读</text>
          </view>
          <text class="ai-card__content">{{ mockAIInsight }}</text>
          <view class="ai-card__tags">
            <view v-for="tag in aiTags" :key="tag" class="ai-card__tag">{{ tag }}</view>
          </view>
        </view>

        <view class="data__bottom-safe" />
      </view>
    </scroll-view>

    <AppTabBar current="pages/data/index" />
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import BaseCard from '@/components/BaseCard.vue'
import TrendChart from '@/components/TrendChart.vue'
import AppTabBar from '@/components/AppTabBar.vue'

// ========================
// 周期切换
// ========================
const periodTabs = [
  { key: 'week', label: '周' },
  { key: 'month', label: '月' },
  { key: 'year', label: '年' }
]
const activePeriod = ref('week')

const periodLabel = computed(() => {
  return { week: '本周', month: '本月', year: '今年' }[activePeriod.value]
})

// ========================
// Mock 数据（按周期区分）
// ========================
const mockPeriodData = {
  week: {
    weightData: [
      { label: '周一', value: 53.2 },
      { label: '周二', value: 53.0 },
      { label: '周三', value: 52.9 },
      { label: '周四', value: 52.8 },
      { label: '周五', value: 52.8 },
      { label: '周六', value: 52.7 },
      { label: '今日', value: 52.6 }
    ],
    fatData: [
      { label: '周一', value: 24.8 },
      { label: '周二', value: 24.7 },
      { label: '周三', value: 24.6 },
      { label: '周四', value: 24.5 },
      { label: '周五', value: 24.5 },
      { label: '周六', value: 24.4 },
      { label: '今日', value: 24.2 }
    ],
    weightChange: '0.6', fatChange: '0.6',
    weightMax: '53.2', weightMin: '52.6', weightAvg: '52.9',
    summary: [
      { icon: '⚖️', label: '平均体重', value: '52.9kg', color: '#FF5C8A', bg: 'rgba(255,92,138,0.1)' },
      { icon: '📉', label: '体重变化', value: '-0.6kg', color: '#34C759', bg: 'rgba(52,199,89,0.1)' },
      { icon: '💧', label: '平均体脂', value: '24.5%', color: '#6BA8FF', bg: 'rgba(107,168,255,0.1)' },
      { icon: '🔥', label: '平均消耗', value: '356kcal', color: '#FFB340', bg: 'rgba(255,179,64,0.1)' }
    ]
  },
  month: {
    weightData: [
      { label: '第1周', value: 53.8 },
      { label: '第2周', value: 53.4 },
      { label: '第3周', value: 53.0 },
      { label: '第4周', value: 52.6 }
    ],
    fatData: [
      { label: '第1周', value: 25.2 },
      { label: '第2周', value: 24.9 },
      { label: '第3周', value: 24.6 },
      { label: '第4周', value: 24.2 }
    ],
    weightChange: '1.2', fatChange: '1.0',
    weightMax: '53.8', weightMin: '52.6', weightAvg: '53.2',
    summary: [
      { icon: '⚖️', label: '平均体重', value: '53.2kg', color: '#FF5C8A', bg: 'rgba(255,92,138,0.1)' },
      { icon: '📉', label: '体重变化', value: '-1.2kg', color: '#34C759', bg: 'rgba(52,199,89,0.1)' },
      { icon: '💧', label: '平均体脂', value: '24.7%', color: '#6BA8FF', bg: 'rgba(107,168,255,0.1)' },
      { icon: '🔥', label: '平均消耗', value: '342kcal', color: '#FFB340', bg: 'rgba(255,179,64,0.1)' }
    ]
  },
  year: {
    weightData: [
      { label: '1月', value: 56.5 }, { label: '2月', value: 56.0 },
      { label: '3月', value: 55.4 }, { label: '4月', value: 54.8 },
      { label: '5月', value: 54.2 }, { label: '6月', value: 53.6 },
      { label: '7月', value: 53.2 }, { label: '8月', value: 52.9 },
      { label: '9月', value: 52.6 }, { label: '10月', value: 52.2 },
      { label: '11月', value: 51.8 }, { label: '今月', value: 51.5 }
    ],
    fatData: [
      { label: '1月', value: 27.2 }, { label: '4月', value: 26.4 },
      { label: '7月', value: 25.5 }, { label: '今月', value: 24.2 }
    ],
    weightChange: '5.0', fatChange: '3.0',
    weightMax: '56.5', weightMin: '51.5', weightAvg: '53.7',
    summary: [
      { icon: '⚖️', label: '平均体重', value: '53.7kg', color: '#FF5C8A', bg: 'rgba(255,92,138,0.1)' },
      { icon: '📉', label: '体重变化', value: '-5.0kg', color: '#34C759', bg: 'rgba(52,199,89,0.1)' },
      { icon: '💧', label: '平均体脂', value: '25.8%', color: '#6BA8FF', bg: 'rgba(107,168,255,0.1)' },
      { icon: '🔥', label: '平均消耗', value: '328kcal', color: '#FFB340', bg: 'rgba(255,179,64,0.1)' }
    ]
  }
}

const currentPeriodData = computed(() => mockPeriodData[activePeriod.value])

const mockMeasures = ref([
  { icon: '📏', name: '腰围', current: '68.5', change: '↓1.2cm', changeType: 'down' },
  { icon: '🍑', name: '臀围', current: '89.2', change: '↓0.8cm', changeType: 'down' },
  { icon: '🦵', name: '大腿围', current: '52.4', change: '↓0.6cm', changeType: 'down' },
  { icon: '💪', name: '上臂围', current: '28.1', change: '↓0.3cm', changeType: 'down' }
])

// 六维评分
const mockDimensions = ref([
  { name: '体重', score: 75, color: '#FF5C8A' },
  { name: '体脂', score: 68, color: '#6BA8FF' },
  { name: '腰围', score: 72, color: '#8E7CFF' },
  { name: '睡眠', score: 85, color: '#34C759' },
  { name: '运动', score: 78, color: '#FFB340' },
  { name: '饮食', score: 80, color: '#FF5C8A' }
])

const mockAIInsight = ref('本周整体趋势良好，体重稳步下降 0.6kg，体脂率同步改善。建议保持当前饮食结构，蛋白质摄入比较充足。下周可以适当增加有氧运动时长，尝试将步行目标提升至 10000 步。你已超越 78% 的同类用户，继续加油！')

const aiTags = ref(['饮食均衡', '运动待加强', '睡眠良好'])

// ========================
// 雷达图 SVG 计算
// ========================
// 生成正六边形顶点字符串（用于 polygon points）
function hexPoints(cx, cy, r) {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2
    const x = (cx + r * Math.cos(angle)).toFixed(1)
    const y = (cy + r * Math.sin(angle)).toFixed(1)
    return `${x},${y}`
  }).join(' ')
}

// 数据六边形顶点（基于各维度得分）
const dataPoints = computed(() =>
  mockDimensions.value.map((dim, i) => {
    const r = (dim.score / 100) * 110
    const angle = (Math.PI / 3) * i - Math.PI / 2
    return { x: 130 + r * Math.cos(angle), y: 130 + r * Math.sin(angle) }
  })
)

const dataHexPoints = computed(() =>
  dataPoints.value.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
)

// 六个标签的定位（环绕雷达图）
function radarLabelStyle(i) {
  const positions = [
    { top: '-40rpx', left: '50%', transform: 'translateX(-50%)' },
    { top: '15%', right: '-60rpx' },
    { bottom: '15%', right: '-60rpx' },
    { bottom: '-40rpx', left: '50%', transform: 'translateX(-50%)' },
    { bottom: '15%', left: '-60rpx' },
    { top: '15%', left: '-60rpx' }
  ]
  const s = positions[i] || {}
  return Object.entries(s).map(([k, v]) => `${k}:${v}`).join(';')
}

// ========================
// 方法
// ========================
function switchPeriod(key) {
  activePeriod.value = key
}
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.data {
  min-height: 100vh;
  background: $color-bg;
  display: flex;
  flex-direction: column;

  &__status-bar {
    height: var(--status-bar-height, 44px);
    background: transparent;
  }

  &__header {
    @include flex-between;
    padding: 20rpx $spacing-page 24rpx;
  }

  &__title {
    font-size: 40rpx;
    font-weight: 700;
    color: $color-text-primary;
  }

  &__scroll {
    flex: 1;
    height: 0;
  }

  &__content {
    padding: 0 $spacing-page;
    padding-bottom: calc(#{$tab-bar-height} + 20rpx);
  }

  &__bottom-safe { height: 0; }
}

/* 周期 Tab */
.period-tabs {
  @include flex-row;
  background: $color-border;
  border-radius: $radius-full;
  padding: 4rpx;
  gap: 0;

  &__item {
    padding: 10rpx 28rpx;
    border-radius: $radius-full;
    transition: all 0.2s;

    &:active { opacity: 0.7; }

    &--active {
      background: $color-primary;
    }
  }

  &__text {
    font-size: 24rpx;
    color: $color-text-hint;
    font-weight: 500;
  }

  &__item--active &__text {
    color: #FFFFFF;
    font-weight: 600;
  }
}

/* 卡片头部 */
.card-header {
  @include flex-between;
  margin-bottom: 20rpx;
}

.card-title {
  font-size: 30rpx;
  font-weight: 600;
  color: $color-text-primary;
}

.card-subtitle {
  font-size: 22rpx;
  color: $color-text-hint;
}

.card-period-label {
  display: block;
  font-size: 22rpx;
  color: $color-text-hint;
  margin-top: 4rpx;
}

/* 体重变化标签 */
.weight-badge {
  background: rgba(52, 199, 89, 0.12);
  border-radius: $radius-full;
  padding: 8rpx 20rpx;

  &__down {
    font-size: 24rpx;
    font-weight: 600;
    color: $color-success;
  }
}

/* 趋势图底部统计 */
.trend-footer {
  @include flex-row;
  justify-content: space-around;
  margin-top: 16rpx;
  padding-top: 16rpx;
  border-top: 1px solid $color-border;

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6rpx;
  }

  &__label {
    font-size: 20rpx;
    color: $color-text-hint;
  }

  &__value {
    font-size: 26rpx;
    font-weight: 600;
    color: $color-text-primary;
  }
}

/* 数据汇总网格 */
.summary-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
}

.summary-item {
  background: $color-bg;
  border-radius: $radius-medium;
  padding: 20rpx;
  display: flex;
  flex-direction: column;
  gap: 10rpx;

  &__icon-wrap {
    width: 60rpx;
    height: 60rpx;
    border-radius: $radius-small;
    @include flex-center;
  }

  &__icon {
    font-size: 32rpx;
  }

  &__value {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
  }

  &__label {
    font-size: 22rpx;
    color: $color-text-hint;
  }
}

/* 围度列表 */
.measure-list {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.measure-item {
  @include flex-between;
  padding: 22rpx 0;
  border-bottom: 1px solid $color-border;

  &:last-child { border-bottom: none; }

  &__left {
    @include flex-row;
    gap: 16rpx;
  }

  &__icon {
    font-size: 32rpx;
  }

  &__name {
    font-size: 28rpx;
    color: $color-text-primary;
    font-weight: 500;
  }

  &__right {
    @include flex-row;
    gap: 16rpx;
    align-items: center;
  }

  &__value {
    font-size: 28rpx;
    font-weight: 600;
    color: $color-text-primary;
  }

  &__change {
    font-size: 22rpx;
    padding: 6rpx 14rpx;
    border-radius: $radius-full;

    &--down {
      color: $color-success;
      background: rgba(52, 199, 89, 0.12);
    }

    &--up {
      color: $color-danger;
      background: rgba(255, 107, 107, 0.12);
    }
  }
}

/* 雷达图 */
.radar-wrap {
  position: relative;
  @include flex-center;
  padding: 50rpx;

  svg {
    width: 300rpx;
    height: 260rpx;
  }
}

.radar-labels {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.radar-label {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4rpx;

  &__name {
    font-size: 20rpx;
    color: $color-text-hint;
    white-space: nowrap;
  }

  &__score {
    font-size: 24rpx;
    font-weight: 700;
  }
}

/* AI 解读卡 */
.ai-card {
  background: $color-card;
  border-radius: $radius-large;
  padding: $spacing-card-inner;
  box-shadow: $shadow-card;
  margin-bottom: $spacing-module;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4rpx;
    @include gradient-primary;
  }

  &__header {
    @include flex-row;
    gap: 16rpx;
    margin-bottom: 16rpx;
  }

  &__icon-wrap {
    width: 56rpx;
    height: 56rpx;
    border-radius: $radius-small;
    background: $color-pink-bg;
    @include flex-center;
  }

  &__icon {
    font-size: 30rpx;
  }

  &__title {
    font-size: 28rpx;
    font-weight: 600;
    color: $color-text-primary;
  }

  &__content {
    font-size: 24rpx;
    color: $color-text-body;
    line-height: 1.7;
    margin-bottom: 20rpx;
    display: block;
  }

  &__tags {
    @include flex-row;
    gap: 12rpx;
    flex-wrap: wrap;
  }

  &__tag {
    font-size: 20rpx;
    color: $color-primary;
    background: $color-pink-bg;
    padding: 8rpx 18rpx;
    border-radius: $radius-full;
  }
}
</style>
