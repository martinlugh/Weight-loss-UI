<template>
  <view class="record">
    <view class="record__status-bar" />

    <!-- 顶部标题 -->
    <view class="record__header">
      <text class="record__title">饮食记录</text>
      <text class="record__date">{{ todayLabel }}</text>
    </view>

    <!-- 横向日期选择器 -->
    <scroll-view
      class="date-picker"
      scroll-x
      enhanced
      :show-scrollbar="false"
      :scroll-left="dateScrollLeft"
    >
      <view class="date-picker__inner">
        <view
          v-for="(d, i) in dateList"
          :key="d.key"
          class="date-picker__item"
          :class="{ 'date-picker__item--active': selectedDateIndex === i }"
          @click="selectDate(i)"
        >
          <text class="date-picker__week">{{ d.weekText }}</text>
          <view class="date-picker__circle">
            <text class="date-picker__day">{{ d.day }}</text>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- 主体内容 -->
    <scroll-view class="record__scroll" scroll-y enhanced :show-scrollbar="false">
      <view class="record__content">

        <!-- 饮食记录卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">今日饮食</text>
            <text class="diet-kcal-remain">剩余 <text class="diet-kcal-remain__num">{{ mockDiet.remain }}</text> kcal</text>
          </view>

          <!-- 热量环形图 -->
          <view class="kcal-ring-row">
            <view class="kcal-ring">
              <svg width="180" height="180" viewBox="0 0 180 180">
                <circle cx="90" cy="90" r="72" fill="none" stroke="#EFEFF4" stroke-width="16"/>
                <circle
                  cx="90" cy="90" r="72"
                  fill="none"
                  stroke="url(#kcalGrad)"
                  stroke-width="16"
                  stroke-linecap="round"
                  :stroke-dasharray="`${kcalArcLen} ${kcalTotal}`"
                  transform="rotate(-90 90 90)"
                />
                <defs>
                  <linearGradient id="kcalGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#FF6B95"/>
                    <stop offset="100%" stop-color="#FF8FB1"/>
                  </linearGradient>
                </defs>
                <text x="90" y="84" text-anchor="middle" font-size="32" font-weight="700" fill="#111111">
                  {{ mockDiet.intake }}
                </text>
                <text x="90" y="106" text-anchor="middle" font-size="16" fill="#A0A0A0">kcal 已摄入</text>
              </svg>
            </view>
            <view class="kcal-info">
              <view class="kcal-info__item">
                <text class="kcal-info__label">目标</text>
                <text class="kcal-info__value">{{ mockDiet.target }} kcal</text>
              </view>
              <view class="kcal-info__item">
                <text class="kcal-info__label">已摄入</text>
                <text class="kcal-info__value primary">{{ mockDiet.intake }} kcal</text>
              </view>
              <view class="kcal-info__item">
                <text class="kcal-info__label">剩余</text>
                <text class="kcal-info__value success">{{ mockDiet.remain }} kcal</text>
              </view>
            </view>
          </view>

          <!-- 三大营养素进度 -->
          <view class="nutrients">
            <view v-for="n in mockNutrients" :key="n.name" class="nutrients__item">
              <view class="nutrients__top">
                <text class="nutrients__name" :style="{ color: n.color }">{{ n.name }}</text>
                <text class="nutrients__value">{{ n.current }}/{{ n.target }}g</text>
              </view>
              <ProgressBar :percent="(n.current / n.target) * 100" :height="10" :color="n.colorKey" />
            </view>
          </view>
        </BaseCard>

        <!-- 三餐列表 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">三餐详情</text>
            <view class="add-meal-btn" @click="onAddMeal">
              <text class="add-meal-btn__text">+ 添加</text>
            </view>
          </view>

          <view v-for="meal in mockMeals" :key="meal.id" class="meal-item">
            <view class="meal-item__header">
              <view class="meal-item__icon-wrap" :style="{ background: meal.bg }">
                <text class="meal-item__icon">{{ meal.icon }}</text>
              </view>
              <view class="meal-item__info">
                <text class="meal-item__name">{{ meal.name }}</text>
                <text class="meal-item__kcal">{{ meal.kcal }} kcal</text>
              </view>
              <view class="meal-item__add" @click="onAddFood(meal)">
                <text class="meal-item__add-icon">＋</text>
              </view>
            </view>
            <view v-if="meal.foods.length" class="meal-item__foods">
              <view v-for="food in meal.foods" :key="food.name" class="food-tag">
                <text class="food-tag__name">{{ food.name }}</text>
                <text class="food-tag__kcal">{{ food.kcal }}kcal</text>
              </view>
            </view>
          </view>
        </BaseCard>

        <!-- 运动记录卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">🏃 运动记录</text>
            <view class="add-meal-btn" @click="onAddExercise">
              <text class="add-meal-btn__text">+ 添加</text>
            </view>
          </view>
          <view class="exercise-stats">
            <view class="exercise-stats__item">
              <text class="exercise-stats__icon">🔥</text>
              <text class="exercise-stats__value">{{ mockExercise.burnKcal }}</text>
              <text class="exercise-stats__unit">kcal 消耗</text>
            </view>
            <view class="exercise-stats__divider" />
            <view class="exercise-stats__item">
              <text class="exercise-stats__icon">⏱️</text>
              <text class="exercise-stats__value">{{ mockExercise.minutes }}</text>
              <text class="exercise-stats__unit">分钟运动</text>
            </view>
            <view class="exercise-stats__divider" />
            <view class="exercise-stats__item">
              <text class="exercise-stats__icon">💪</text>
              <text class="exercise-stats__value">{{ mockExercise.count }}</text>
              <text class="exercise-stats__unit">次训练</text>
            </view>
          </view>
          <view v-for="ex in mockExercise.list" :key="ex.name" class="exercise-item">
            <view class="exercise-item__dot" />
            <text class="exercise-item__name">{{ ex.name }}</text>
            <text class="exercise-item__detail">{{ ex.minutes }}分钟 · {{ ex.kcal }}kcal</text>
          </view>
        </BaseCard>

        <!-- 身体记录卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">📊 今日体测</text>
            <view class="add-meal-btn" @click="onAddBody">
              <text class="add-meal-btn__text">去记录</text>
            </view>
          </view>
          <view class="body-metrics">
            <view v-for="m in mockBodyMetrics" :key="m.label" class="body-metric-item">
              <view class="body-metric-item__icon-wrap" :style="{ background: m.bg }">
                <text>{{ m.icon }}</text>
              </view>
              <view class="body-metric-item__content">
                <text class="body-metric-item__label">{{ m.label }}</text>
                <view class="body-metric-item__row">
                  <text class="body-metric-item__value">{{ m.value }}</text>
                  <text class="body-metric-item__unit">{{ m.unit }}</text>
                  <text class="body-metric-item__trend" :style="{ color: m.trendColor }">{{ m.trend }}</text>
                </view>
              </view>
            </view>
          </view>
        </BaseCard>

        <!-- 今日打卡按钮 -->
        <view class="checkin-btn" :class="{ 'checkin-btn--done': isCheckedIn }" @click="onCheckin">
          <text class="checkin-btn__text">{{ isCheckedIn ? '✓ 今日已打卡' : '完成今日打卡 🎉' }}</text>
        </view>

        <view class="record__bottom-safe" />
      </view>
    </scroll-view>

    <AppTabBar current="pages/record/index" />
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import BaseCard from '@/components/BaseCard.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import AppTabBar from '@/components/AppTabBar.vue'

// ========================
// Mock 数据
// ========================
const mockDiet = ref({ intake: 1286, target: 1500, remain: 214 })

const mockNutrients = ref([
  { name: '碳水', current: 145, target: 190, color: '#FFB340', colorKey: 'carb' },
  { name: '蛋白质', current: 68, target: 80, color: '#FF5C8A', colorKey: 'protein' },
  { name: '脂肪', current: 38, target: 50, color: '#6BA8FF', colorKey: 'fat' }
])

const mockMeals = ref([
  {
    id: 1, name: '早餐', icon: '🌅', bg: 'rgba(255,179,64,0.12)', kcal: 386,
    foods: [
      { name: '水煮鸡蛋×2', kcal: 140 },
      { name: '低脂牛奶 250ml', kcal: 108 },
      { name: '全麦面包×1', kcal: 138 }
    ]
  },
  {
    id: 2, name: '午餐', icon: '☀️', bg: 'rgba(52,199,89,0.12)', kcal: 620,
    foods: [
      { name: '糙米饭 150g', kcal: 195 },
      { name: '清蒸鱼 200g', kcal: 200 },
      { name: '炒时蔬', kcal: 80 },
      { name: '豆腐汤', kcal: 145 }
    ]
  },
  {
    id: 3, name: '晚餐', icon: '🌙', bg: 'rgba(142,124,255,0.12)', kcal: 280,
    foods: [
      { name: '番薯 200g', kcal: 180 },
      { name: '凉拌黄瓜', kcal: 30 },
      { name: '水煮虾', kcal: 70 }
    ]
  }
])

const mockExercise = ref({
  burnKcal: 320,
  minutes: 45,
  count: 1,
  list: [
    { name: '快走', minutes: 25, kcal: 150 },
    { name: '居家训练', minutes: 20, kcal: 170 }
  ]
})

const mockBodyMetrics = ref([
  { icon: '⚖️', label: '体重', value: '52.6', unit: 'kg', trend: '↓0.2', trendColor: '#34C759', bg: 'rgba(255,92,138,0.1)' },
  { icon: '📏', label: '体脂率', value: '24.2', unit: '%', trend: '↓0.1%', trendColor: '#34C759', bg: 'rgba(107,168,255,0.1)' },
  { icon: '📐', label: '腰围', value: '68.5', unit: 'cm', trend: '↓0.3cm', trendColor: '#34C759', bg: 'rgba(142,124,255,0.1)' }
])

// ========================
// 日期选择器（近14天）
// ========================
const today = new Date()
const selectedDateIndex = ref(13) // 默认选中今日（最后一个）
const dateScrollLeft = ref(9999)

const dateList = computed(() => {
  const weeks = ['日', '一', '二', '三', '四', '五', '六']
  return Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() - (13 - i))
    return {
      key: i,
      weekText: weeks[d.getDay()],
      day: d.getDate(),
      month: d.getMonth() + 1
    }
  })
})

const todayLabel = computed(() => {
  const m = today.getMonth() + 1
  const d = today.getDate()
  return `${m}月${d}日`
})

// 热量圆弧
const kcalTotal = computed(() => Math.PI * 2 * 72)
const kcalArcLen = computed(() => (mockDiet.value.intake / mockDiet.value.target) * kcalTotal.value)

const isCheckedIn = ref(false)

// ========================
// 方法
// ========================
function selectDate(i) {
  selectedDateIndex.value = i
}

function onAddMeal() {
  uni.showToast({ title: '添加饮食（开发中）', icon: 'none' })
}

function onAddFood(meal) {
  uni.showToast({ title: `添加${meal.name}食物（开发中）`, icon: 'none' })
}

function onAddExercise() {
  uni.showToast({ title: '添加运动（开发中）', icon: 'none' })
}

function onAddBody() {
  uni.showToast({ title: '去记录体测数据（开发中）', icon: 'none' })
}

function onCheckin() {
  if (isCheckedIn.value) return
  isCheckedIn.value = true
  uni.showToast({ title: '打卡成功！继续加油 🎉', icon: 'none' })
}
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.record {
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
    padding: 20rpx $spacing-page 16rpx;
  }

  &__title {
    font-size: 40rpx;
    font-weight: 700;
    color: $color-text-primary;
  }

  &__date {
    font-size: 24rpx;
    color: $color-text-hint;
  }

  &__scroll {
    flex: 1;
    height: 0;
  }

  &__content {
    padding: 16rpx $spacing-page;
    padding-bottom: calc(#{$tab-bar-height} + 20rpx);
  }

  &__bottom-safe { height: 0; }
}

/* 横向日期选择器 */
.date-picker {
  width: 100%;
  white-space: nowrap;
  margin-bottom: 16rpx;

  &__inner {
    display: inline-flex;
    padding: 0 $spacing-page;
    gap: 8rpx;
  }

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8rpx;
    padding: 12rpx 8rpx;
    border-radius: $radius-medium;
    transition: all 0.2s;
    min-width: 80rpx;

    &:active { opacity: 0.7; }

    &--active {
      background: $color-pink-bg;
    }
  }

  &__week {
    font-size: 20rpx;
    color: $color-text-hint;
  }

  &__circle {
    width: 56rpx;
    height: 56rpx;
    border-radius: 50%;
    @include flex-center;
  }

  &__item--active &__circle {
    background: $color-primary;
  }

  &__day {
    font-size: 28rpx;
    font-weight: 600;
    color: $color-text-primary;
  }

  &__item--active &__day {
    color: #FFFFFF;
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

.diet-kcal-remain {
  font-size: 22rpx;
  color: $color-text-hint;

  &__num {
    font-size: 28rpx;
    font-weight: 700;
    color: $color-success;
  }
}

/* 热量环 + 信息 */
.kcal-ring-row {
  @include flex-row;
  gap: 24rpx;
  margin-bottom: 24rpx;
}

.kcal-ring {
  width: 180rpx;
  height: 180rpx;
  flex-shrink: 0;

  svg { width: 100%; height: 100%; }
}

.kcal-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16rpx;

  &__item {
    @include flex-between;
  }

  &__label {
    font-size: 24rpx;
    color: $color-text-hint;
  }

  &__value {
    font-size: 26rpx;
    font-weight: 600;
    color: $color-text-primary;

    &.primary { color: $color-primary; }
    &.success { color: $color-success; }
  }
}

/* 营养素 */
.nutrients {
  display: flex;
  flex-direction: column;
  gap: 16rpx;

  &__item {
    display: flex;
    flex-direction: column;
    gap: 8rpx;
  }

  &__top {
    @include flex-between;
  }

  &__name {
    font-size: 22rpx;
    font-weight: 600;
  }

  &__value {
    font-size: 22rpx;
    color: $color-text-hint;
  }
}

/* 添加按钮 */
.add-meal-btn {
  padding: 10rpx 24rpx;
  border: 1px solid $color-primary;
  border-radius: $radius-full;

  &:active { opacity: 0.7; }

  &__text {
    font-size: 22rpx;
    color: $color-primary;
  }
}

/* 三餐列表 */
.meal-item {
  padding: 20rpx 0;
  border-bottom: 1px solid $color-border;

  &:last-child { border-bottom: none; }

  &__header {
    @include flex-row;
    gap: 16rpx;
    margin-bottom: 16rpx;
  }

  &__icon-wrap {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-small;
    @include flex-center;
    flex-shrink: 0;
  }

  &__icon {
    font-size: 32rpx;
  }

  &__info {
    flex: 1;
  }

  &__name {
    display: block;
    font-size: 28rpx;
    font-weight: 600;
    color: $color-text-primary;
  }

  &__kcal {
    font-size: 22rpx;
    color: $color-text-hint;
  }

  &__add {
    width: 52rpx;
    height: 52rpx;
    border-radius: 50%;
    background: $color-pink-bg;
    @include flex-center;
    &:active { opacity: 0.7; }
  }

  &__add-icon {
    font-size: 32rpx;
    color: $color-primary;
    line-height: 1;
  }

  &__foods {
    display: flex;
    flex-wrap: wrap;
    gap: 10rpx;
    padding-left: 80rpx;
  }
}

.food-tag {
  background: $color-bg;
  border-radius: $radius-full;
  padding: 8rpx 18rpx;
  @include flex-row;
  gap: 8rpx;

  &__name {
    font-size: 22rpx;
    color: $color-text-body;
  }

  &__kcal {
    font-size: 20rpx;
    color: $color-text-hint;
  }
}

/* 运动统计 */
.exercise-stats {
  @include flex-row;
  justify-content: space-around;
  background: $color-bg;
  border-radius: $radius-medium;
  padding: 24rpx 0;
  margin-bottom: 20rpx;

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6rpx;
    flex: 1;
  }

  &__divider {
    width: 1px;
    height: 50rpx;
    background: $color-border;
  }

  &__icon {
    font-size: 36rpx;
  }

  &__value {
    font-size: 36rpx;
    font-weight: 700;
    color: $color-text-primary;
    line-height: 1;
  }

  &__unit {
    font-size: 20rpx;
    color: $color-text-hint;
  }
}

.exercise-item {
  @include flex-row;
  gap: 16rpx;
  padding: 16rpx 0;
  border-bottom: 1px solid $color-border;

  &:last-child { border-bottom: none; }

  &__dot {
    width: 10rpx;
    height: 10rpx;
    border-radius: 50%;
    background: $color-primary;
    flex-shrink: 0;
    margin-top: 2rpx;
  }

  &__name {
    flex: 1;
    font-size: 26rpx;
    color: $color-text-primary;
    font-weight: 500;
  }

  &__detail {
    font-size: 22rpx;
    color: $color-text-hint;
  }
}

/* 体测指标 */
.body-metrics {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.body-metric-item {
  @include flex-row;
  gap: 20rpx;
  background: $color-bg;
  border-radius: $radius-medium;
  padding: 18rpx;

  &__icon-wrap {
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-small;
    @include flex-center;
    font-size: 34rpx;
    flex-shrink: 0;
  }

  &__content { flex: 1; }

  &__label {
    display: block;
    font-size: 22rpx;
    color: $color-text-hint;
    margin-bottom: 6rpx;
  }

  &__row {
    @include flex-row;
    gap: 8rpx;
    align-items: baseline;
  }

  &__value {
    font-size: 36rpx;
    font-weight: 700;
    color: $color-text-primary;
    line-height: 1;
  }

  &__unit {
    font-size: 22rpx;
    color: $color-text-hint;
  }

  &__trend {
    font-size: 22rpx;
    font-weight: 500;
  }
}

/* 打卡按钮 */
.checkin-btn {
  @include gradient-primary;
  border-radius: $radius-button;
  height: 96rpx;
  @include flex-center;
  margin-bottom: $spacing-module;
  transition: opacity 0.15s;

  &:active { opacity: 0.85; }

  &--done {
    background: $color-border;
    background-image: none;
  }

  &__text {
    font-size: 32rpx;
    font-weight: 600;
    color: #FFFFFF;
    letter-spacing: 2rpx;
  }

  &--done &__text {
    color: $color-text-hint;
  }
}
</style>
