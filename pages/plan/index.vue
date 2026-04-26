<template>
  <view class="plan">
    <view class="plan__status-bar" />

    <!-- 顶部标题栏 -->
    <view class="plan__header">
      <text class="plan__title">我的计划</text>
      <view class="plan__edit-btn" @click="onEdit">
        <text class="plan__edit-text">编辑</text>
      </view>
    </view>

    <scroll-view class="plan__scroll" scroll-y enhanced :show-scrollbar="false">
      <view class="plan__content">

        <!-- 当前计划卡 -->
        <view class="current-plan">
          <view class="current-plan__bg" />
          <view class="current-plan__body">
            <view class="current-plan__top">
              <view class="current-plan__tag">进行中</view>
              <text class="current-plan__name">{{ mockPlan.name }}</text>
              <text class="current-plan__duration">预计 {{ mockPlan.weeks }} 周 · 已坚持 {{ mockPlan.persistDays }} 天</text>
            </view>
            <!-- 进度 -->
            <view class="current-plan__progress-area">
              <view class="current-plan__progress-info">
                <text class="current-plan__progress-label">整体进度</text>
                <text class="current-plan__progress-value">{{ mockPlan.progress }}%</text>
              </view>
              <view class="current-plan__bar-track">
                <view
                  class="current-plan__bar-fill"
                  :style="{ width: mockPlan.progress + '%' }"
                />
              </view>
            </view>
          </view>
        </view>

        <!-- 本周日历 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">本周打卡</text>
            <text class="card-subtitle">{{ weekLabel }}</text>
          </view>
          <view class="week-calendar">
            <view
              v-for="day in weekDays"
              :key="day.key"
              class="week-calendar__item"
              :class="{
                'week-calendar__item--today': day.isToday,
                'week-calendar__item--done': day.done,
                'week-calendar__item--past': day.isPast && !day.done
              }"
              @click="onDayClick(day)"
            >
              <text class="week-calendar__week-text">{{ day.weekText }}</text>
              <view class="week-calendar__dot-wrap">
                <text v-if="day.done" class="week-calendar__check">✓</text>
                <text v-else class="week-calendar__date">{{ day.date }}</text>
              </view>
            </view>
          </view>
        </BaseCard>

        <!-- 今日计划任务 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">今日任务</text>
            <view class="card-badge">{{ donePlanTasks }}/{{ mockPlanTasks.length }}</view>
          </view>
          <ProgressBar
            :percent="(donePlanTasks / mockPlanTasks.length) * 100"
            :height="8"
            color="primary"
          />
          <view style="margin-top: 8rpx;" />
          <TaskItem
            v-for="task in mockPlanTasks"
            :key="task.id"
            :task="task"
            @toggle="togglePlanTask"
          />
        </BaseCard>

        <!-- 阶段卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">当前阶段</text>
            <view class="stage-tag">第 1-4 周</view>
          </view>
          <view class="stage-card">
            <text class="stage-card__phase">🌱 减脂启动期</text>
            <text class="stage-card__desc">重点目标：建立热量缺口，养成健康饮食习惯，每日缺口约 300-500 kcal</text>
          </view>
          <!-- 阶段进度 -->
          <view class="stage-steps">
            <view
              v-for="(s, i) in mockStages"
              :key="i"
              class="stage-steps__item"
              :class="{
                'stage-steps__item--active': s.active,
                'stage-steps__item--done': s.done
              }"
            >
              <view class="stage-steps__dot">
                <text v-if="s.done" class="stage-steps__tick">✓</text>
                <text v-else class="stage-steps__num">{{ i + 1 }}</text>
              </view>
              <view class="stage-steps__info">
                <text class="stage-steps__name">{{ s.name }}</text>
                <text class="stage-steps__range">{{ s.range }}</text>
              </view>
              <view v-if="s.active" class="stage-steps__now-tag">当前</view>
            </view>
          </view>
        </BaseCard>

        <!-- 饮食建议卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">🍽️ 饮食建议</text>
          </view>
          <view class="suggest-list">
            <view v-for="(item, i) in mockDietSuggests" :key="i" class="suggest-item">
              <view class="suggest-item__icon" :style="{ background: item.bg }">
                <text>{{ item.icon }}</text>
              </view>
              <view class="suggest-item__content">
                <text class="suggest-item__title">{{ item.title }}</text>
                <text class="suggest-item__desc">{{ item.desc }}</text>
              </view>
            </view>
          </view>
        </BaseCard>

        <!-- 运动建议卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">🏃 运动建议</text>
          </view>
          <view class="suggest-list">
            <view v-for="(item, i) in mockExerciseSuggests" :key="i" class="suggest-item">
              <view class="suggest-item__icon" :style="{ background: item.bg }">
                <text>{{ item.icon }}</text>
              </view>
              <view class="suggest-item__content">
                <text class="suggest-item__title">{{ item.title }}</text>
                <text class="suggest-item__desc">{{ item.desc }}</text>
              </view>
            </view>
          </view>
        </BaseCard>

        <view class="plan__bottom-safe" />
      </view>
    </scroll-view>

    <AppTabBar current="pages/plan/index" />
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import BaseCard from '@/components/BaseCard.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import TaskItem from '@/components/TaskItem.vue'
import AppTabBar from '@/components/AppTabBar.vue'

// ========================
// Mock 数据
// ========================
const mockPlan = ref({
  name: '健康减脂计划',
  weeks: 12,
  persistDays: 18,
  progress: 35
})

const mockPlanTasks = ref([
  { id: 1, title: '早餐补充蛋白质', desc: '鸡蛋 + 豆浆', tag: '饮食', tagType: 'diet', done: true },
  { id: 2, title: '饭后步行 15 分钟', desc: '中饭后户外散步', tag: '运动', tagType: 'exercise', done: true },
  { id: 3, title: '晚餐减少主食', desc: '主食减半，增加蔬菜', tag: '饮食', tagType: 'diet', done: false },
  { id: 4, title: '喝水 2000ml', desc: '少量多次，全天喝够', tag: '饮水', tagType: 'water', done: false },
  { id: 5, title: '22:30 上床休息', desc: '保证 7-8 小时睡眠', tag: '睡眠', tagType: 'sleep', done: false }
])

const mockStages = ref([
  { name: '减脂启动期', range: '第 1-4 周', done: false, active: true },
  { name: '稳步减脂期', range: '第 5-8 周', done: false, active: false },
  { name: '体型塑造期', range: '第 9-12 周', done: false, active: false }
])

const mockDietSuggests = ref([
  { icon: '🥚', title: '增加蛋白质摄入', desc: '每餐保证 20-30g 蛋白质，增加饱腹感', bg: 'rgba(255,179,64,0.12)' },
  { icon: '🥦', title: '多吃高纤维蔬菜', desc: '每日蔬菜不低于 300g，热量低营养丰富', bg: 'rgba(52,199,89,0.12)' },
  { icon: '🚫', title: '减少精制碳水', desc: '减少白米饭、面包，换成杂粮或薯类', bg: 'rgba(255,107,107,0.12)' }
])

const mockExerciseSuggests = ref([
  { icon: '🚶', title: '每日步行', desc: '目标 8000 步，饭后 15 分钟散步效果佳', bg: 'rgba(107,168,255,0.12)' },
  { icon: '💪', title: '力量训练', desc: '每周 2-3 次，保住肌肉量，提高基础代谢', bg: 'rgba(255,92,138,0.12)' }
])

// ========================
// 本周日历数据
// ========================
const today = new Date()
const weekDays = computed(() => {
  const days = ['日', '一', '二', '三', '四', '五', '六']
  // 获取本周一为起点
  const monday = new Date(today)
  const dow = today.getDay() === 0 ? 6 : today.getDay() - 1
  monday.setDate(today.getDate() - dow)

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    const isToday = d.toDateString() === today.toDateString()
    const isPast = d < today && !isToday
    return {
      key: i,
      weekText: ['一', '二', '三', '四', '五', '六', '日'][i],
      date: d.getDate(),
      isToday,
      isPast,
      done: isPast || (isToday && i < 4)
    }
  })
})

const weekLabel = computed(() => {
  const m = today.getMonth() + 1
  const d = today.getDate()
  return `${m}月第${Math.ceil(d / 7)}周`
})

// ========================
// 计算属性
// ========================
const donePlanTasks = computed(() => mockPlanTasks.value.filter(t => t.done).length)

// ========================
// 方法
// ========================
function togglePlanTask(id) {
  const task = mockPlanTasks.value.find(t => t.id === id)
  if (task) task.done = !task.done
}

function onDayClick(day) {
  if (day.isToday) {
    uni.showToast({ title: '今日任务进行中', icon: 'none' })
  }
}

function onEdit() {
  uni.showToast({ title: '编辑计划（开发中）', icon: 'none' })
}
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.plan {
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

  &__edit-btn {
    padding: 10rpx 28rpx;
    border: 1px solid $color-border;
    border-radius: $radius-full;
    &:active { opacity: 0.7; }
  }

  &__edit-text {
    font-size: 24rpx;
    color: $color-text-body;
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

/* 当前计划大卡 */
.current-plan {
  position: relative;
  border-radius: $radius-large;
  overflow: hidden;
  margin-bottom: $spacing-module;
  padding: $spacing-card-inner;

  &__bg {
    position: absolute;
    inset: 0;
    @include gradient-primary;
  }

  &__body {
    position: relative;
    z-index: 1;
  }

  &__top {
    margin-bottom: 24rpx;
  }

  &__tag {
    display: inline-block;
    background: rgba(255, 255, 255, 0.25);
    color: #FFFFFF;
    font-size: 20rpx;
    padding: 6rpx 16rpx;
    border-radius: $radius-full;
    margin-bottom: 12rpx;
  }

  &__name {
    display: block;
    font-size: 36rpx;
    font-weight: 700;
    color: #FFFFFF;
    margin-bottom: 8rpx;
  }

  &__duration {
    display: block;
    font-size: 22rpx;
    color: rgba(255, 255, 255, 0.8);
  }

  &__progress-info {
    @include flex-between;
    margin-bottom: 12rpx;
  }

  &__progress-label {
    font-size: 22rpx;
    color: rgba(255, 255, 255, 0.8);
  }

  &__progress-value {
    font-size: 26rpx;
    font-weight: 600;
    color: #FFFFFF;
  }

  &__bar-track {
    height: 10rpx;
    background: rgba(255, 255, 255, 0.3);
    border-radius: $radius-full;
    overflow: hidden;
  }

  &__bar-fill {
    height: 100%;
    background: #FFFFFF;
    border-radius: $radius-full;
    transition: width 0.5s ease;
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

.card-badge {
  font-size: 24rpx;
  font-weight: 600;
  color: $color-primary;
  background: $color-pink-bg;
  padding: 6rpx 18rpx;
  border-radius: $radius-full;
}

/* 本周日历 */
.week-calendar {
  display: flex;
  gap: 0;
  justify-content: space-between;

  &__item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10rpx;
    padding: 16rpx 4rpx;
    border-radius: $radius-medium;
    transition: all 0.2s;

    &:active { opacity: 0.7; }

    &--today {
      background: $color-pink-bg;
    }
  }

  &__week-text {
    font-size: 20rpx;
    color: $color-text-hint;
  }

  &__dot-wrap {
    width: 52rpx;
    height: 52rpx;
    border-radius: 50%;
    @include flex-center;
  }

  &__item--today &__dot-wrap {
    background: $color-primary;
  }

  &__item--done &__dot-wrap {
    background: rgba(52, 199, 89, 0.15);
  }

  &__check {
    font-size: 26rpx;
    color: $color-success;
    font-weight: 700;
  }

  &__item--today &__check {
    color: #FFFFFF;
  }

  &__date {
    font-size: 26rpx;
    color: $color-text-primary;
    font-weight: 500;
  }

  &__item--today &__date {
    color: #FFFFFF;
    font-weight: 700;
  }

  &__item--past &__date {
    color: $color-text-hint;
  }
}

/* 阶段标签 */
.stage-tag {
  font-size: 22rpx;
  color: $color-primary;
  background: $color-pink-bg;
  padding: 6rpx 16rpx;
  border-radius: $radius-full;
}

.stage-card {
  background: $color-pink-bg;
  border-radius: $radius-medium;
  padding: 20rpx;
  margin-bottom: 24rpx;

  &__phase {
    display: block;
    font-size: 28rpx;
    font-weight: 600;
    color: $color-primary;
    margin-bottom: 8rpx;
  }

  &__desc {
    font-size: 22rpx;
    color: $color-text-body;
    line-height: 1.6;
  }
}

/* 阶段步骤 */
.stage-steps {
  display: flex;
  flex-direction: column;
  gap: 0;

  &__item {
    @include flex-row;
    gap: 20rpx;
    padding: 20rpx 0;
    border-bottom: 1px solid $color-border;

    &:last-child { border-bottom: none; }
  }

  &__dot {
    width: 48rpx;
    height: 48rpx;
    border-radius: 50%;
    border: 2px solid $color-border;
    @include flex-center;
    flex-shrink: 0;
  }

  &__item--active &__dot {
    background: $color-primary;
    border-color: $color-primary;
  }

  &__item--done &__dot {
    background: $color-success;
    border-color: $color-success;
  }

  &__tick {
    color: #FFFFFF;
    font-size: 22rpx;
    font-weight: 700;
  }

  &__num {
    font-size: 22rpx;
    color: $color-text-hint;
  }

  &__item--active &__num {
    color: #FFFFFF;
  }

  &__info {
    flex: 1;
  }

  &__name {
    display: block;
    font-size: 28rpx;
    color: $color-text-primary;
    font-weight: 500;
  }

  &__item--active &__name {
    color: $color-primary;
    font-weight: 600;
  }

  &__range {
    font-size: 22rpx;
    color: $color-text-hint;
  }

  &__now-tag {
    font-size: 20rpx;
    color: $color-primary;
    background: $color-pink-bg;
    padding: 4rpx 14rpx;
    border-radius: $radius-full;
  }
}

/* 建议列表 */
.suggest-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.suggest-item {
  @include flex-row;
  gap: 20rpx;
  padding: 16rpx;
  background: $color-bg;
  border-radius: $radius-medium;

  &__icon {
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-small;
    @include flex-center;
    font-size: 36rpx;
    flex-shrink: 0;
  }

  &__content {
    flex: 1;
  }

  &__title {
    display: block;
    font-size: 26rpx;
    font-weight: 600;
    color: $color-text-primary;
    margin-bottom: 6rpx;
  }

  &__desc {
    font-size: 22rpx;
    color: $color-text-body;
    line-height: 1.5;
  }
}
</style>
