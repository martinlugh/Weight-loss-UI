<template>
  <view class="home">
    <!-- 顶部状态栏占位 -->
    <view class="home__status-bar" />

    <!-- 顶部问候区 -->
    <view class="home__header">
      <view class="home__header-left">
        <view class="home__avatar">
          <text class="home__avatar-text">🌸</text>
        </view>
        <view>
          <text class="home__greeting">{{ greeting }}，{{ mockUser.nickname }}</text>
          <text class="home__motto">{{ mockUser.motto }}</text>
        </view>
      </view>
      <view class="home__notify" @click="onNotify">
        <text class="home__notify-icon">🔔</text>
        <view v-if="hasNotify" class="home__notify-dot" />
      </view>
    </view>

    <!-- 页面主体可滚动区域 -->
    <scroll-view class="home__scroll" scroll-y enhanced :show-scrollbar="false">
      <view class="home__content">

        <!-- 今日减脂指数卡 -->
        <view class="score-card">
          <view class="score-card__bg" />
          <view class="score-card__left">
            <text class="score-card__label">今日减脂指数</text>
            <view class="score-card__score-row">
              <text class="score-card__score">{{ mockSummary.score }}</text>
              <text class="score-card__score-unit">分</text>
            </view>
            <text class="score-card__tip">状态很棒，继续保持 💪</text>
          </view>
          <view class="score-card__right">
            <!-- 圆形进度环（SVG） -->
            <view class="score-card__ring-wrap">
              <svg width="160" height="160" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="64" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="12" />
                <circle
                  cx="80" cy="80" r="64"
                  fill="none"
                  stroke="white"
                  stroke-width="12"
                  stroke-linecap="round"
                  :stroke-dasharray="`${scoreArcLen} ${totalArcLen}`"
                  stroke-dashoffset="0"
                  transform="rotate(-90 80 80)"
                />
                <text x="80" y="84" text-anchor="middle" font-size="32" font-weight="700" fill="white">
                  {{ mockSummary.score }}
                </text>
                <text x="80" y="104" text-anchor="middle" font-size="14" fill="rgba(255,255,255,0.8)">
                  / 100
                </text>
              </svg>
            </view>
          </view>
        </view>

        <!-- 三项指标行 -->
        <view class="metrics-row">
          <view class="metrics-row__item">
            <text class="metrics-row__icon">🔥</text>
            <text class="metrics-row__value">{{ mockSummary.burnKcal }}</text>
            <text class="metrics-row__unit">kcal</text>
            <text class="metrics-row__label">燃脂消耗</text>
          </view>
          <view class="metrics-row__divider" />
          <view class="metrics-row__item">
            <text class="metrics-row__icon">👟</text>
            <text class="metrics-row__value">{{ mockSummary.steps.toLocaleString() }}</text>
            <text class="metrics-row__unit">步</text>
            <text class="metrics-row__label">今日步数</text>
          </view>
          <view class="metrics-row__divider" />
          <view class="metrics-row__item">
            <text class="metrics-row__icon">🎯</text>
            <text class="metrics-row__value">{{ mockSummary.toGoal }}</text>
            <text class="metrics-row__unit">kg</text>
            <text class="metrics-row__label">距目标</text>
          </view>
        </view>

        <!-- 今日减脂任务卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">今日减脂任务</text>
            <view class="card-header__right">
              <text class="card-badge">{{ doneTasks }}/{{ mockTasks.length }}</text>
            </view>
          </view>
          <!-- 任务进度条 -->
          <ProgressBar
            :percent="(doneTasks / mockTasks.length) * 100"
            :height="8"
            color="primary"
          />
          <view style="margin-top: 8rpx;" />
          <!-- 任务列表 -->
          <TaskItem
            v-for="task in mockTasks"
            :key="task.id"
            :task="task"
            @toggle="toggleTask"
          />
        </BaseCard>

        <!-- 体重趋势卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">体重趋势</text>
            <view class="weight-current">
              <text class="weight-current__value">{{ mockWeightData[mockWeightData.length - 1].value }}</text>
              <text class="weight-current__unit">kg</text>
            </view>
          </view>
          <TrendChart
            :data="mockWeightData"
            :active-index="mockWeightData.length - 1"
            :svg-width="600"
            :svg-height="180"
          />
          <view class="weight-tips">
            <text class="weight-tips__text">↓ 较上周减少 0.4kg，你正在稳步前行 🌱</text>
          </view>
        </BaseCard>

        <!-- 连续坚持卡 -->
        <view class="streak-card">
          <view class="streak-card__left">
            <text class="streak-card__fire">🔥</text>
            <view>
              <view class="streak-card__row">
                <text class="streak-card__days">{{ mockStreak.days }}</text>
                <text class="streak-card__days-unit">天</text>
              </view>
              <text class="streak-card__label">连续坚持打卡</text>
            </view>
          </view>
          <view class="streak-card__right">
            <text class="streak-card__percent">超过 {{ mockStreak.beat }}% 用户</text>
            <view class="streak-card__bar-row">
              <view class="streak-card__bar-track">
                <view class="streak-card__bar-fill" :style="{ width: mockStreak.beat + '%' }" />
              </view>
            </view>
            <text class="streak-card__tip">加油，再坚持就到前 10% 了！</text>
          </view>
        </view>

        <!-- 底部安全区占位 -->
        <view class="home__bottom-safe" />
      </view>
    </scroll-view>

    <!-- 底部 TabBar -->
    <AppTabBar current="pages/home/index" />
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import BaseCard from '@/components/BaseCard.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import TaskItem from '@/components/TaskItem.vue'
import TrendChart from '@/components/TrendChart.vue'
import AppTabBar from '@/components/AppTabBar.vue'

// ========================
// Mock 数据（后续替换为接口）
// ========================
const mockUser = ref({
  nickname: '小樱桃',
  motto: '今天也是努力的一天，你最棒啦 ✨',
  avatar: ''
})

const mockSummary = ref({
  score: 82,
  burnKcal: 468,
  steps: 6832,
  toGoal: 3.2
})

const mockTasks = ref([
  { id: 1, title: '早餐补充蛋白质', desc: '鸡蛋 + 低脂牛奶', tag: '饮食', tagType: 'diet', done: true },
  { id: 2, title: '午饭后步行 12 分钟', desc: '饭后轻走，助消化', tag: '运动', tagType: 'exercise', done: true },
  { id: 3, title: '晚餐主食减半', desc: '用蔬菜代替部分主食', tag: '饮食', tagType: 'diet', done: false }
])

const mockWeightData = ref([
  { label: '周一', value: 53.2 },
  { label: '周二', value: 53.0 },
  { label: '周三', value: 52.9 },
  { label: '周四', value: 52.8 },
  { label: '周五', value: 52.8 },
  { label: '周六', value: 52.7 },
  { label: '今日', value: 52.6 }
])

const mockStreak = ref({ days: 7, beat: 78 })

// ========================
// 计算属性
// ========================
const doneTasks = computed(() => mockTasks.value.filter(t => t.done).length)

// 圆弧进度（SVG stroke-dasharray）
const totalArcLen = computed(() => Math.PI * 2 * 64)
const scoreArcLen = computed(() => (mockSummary.value.score / 100) * totalArcLen.value)

// 问候语（按时间段）
const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 6) return '深夜了'
  if (h < 11) return '早上好'
  if (h < 13) return '中午好'
  if (h < 18) return '下午好'
  return '晚上好'
})

const hasNotify = ref(true)

// ========================
// 交互方法
// ========================
function toggleTask(id) {
  const task = mockTasks.value.find(t => t.id === id)
  if (task) task.done = !task.done
}

function onNotify() {
  uni.showToast({ title: '暂无新通知', icon: 'none' })
}
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.home {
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
    background: $color-bg;
  }

  &__header-left {
    @include flex-row;
    gap: 20rpx;
    flex: 1;
  }

  &__avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    background: $color-pink-bg;
    @include flex-center;
    border: 2px solid rgba(255, 92, 138, 0.15);
    flex-shrink: 0;
  }

  &__avatar-text {
    font-size: 40rpx;
  }

  &__greeting {
    display: block;
    font-size: 30rpx;
    font-weight: 600;
    color: $color-text-primary;
    line-height: 1.4;
  }

  &__motto {
    display: block;
    font-size: 22rpx;
    color: $color-text-hint;
    line-height: 1.4;
    margin-top: 2rpx;
  }

  &__notify {
    position: relative;
    width: 72rpx;
    height: 72rpx;
    @include flex-center;
    border-radius: 50%;
    background: $color-card;
    box-shadow: $shadow-card;

    &:active { opacity: 0.7; }
  }

  &__notify-icon {
    font-size: 36rpx;
  }

  &__notify-dot {
    position: absolute;
    top: 14rpx;
    right: 14rpx;
    width: 14rpx;
    height: 14rpx;
    border-radius: 50%;
    background: $color-danger;
    border: 2px solid $color-bg;
  }

  &__scroll {
    flex: 1;
    height: 0;
  }

  &__content {
    padding: 0 $spacing-page;
    padding-bottom: calc(#{$tab-bar-height} + 20rpx);
  }

  &__bottom-safe {
    height: 0;
  }
}

/* 今日指数大卡 */
.score-card {
  position: relative;
  border-radius: $radius-large;
  padding: $spacing-card-inner;
  overflow: hidden;
  @include flex-between;
  margin-bottom: $spacing-module;

  &__bg {
    position: absolute;
    inset: 0;
    @include gradient-primary;
    z-index: 0;
  }

  &__left,
  &__right {
    position: relative;
    z-index: 1;
  }

  &__label {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.85);
  }

  &__score-row {
    @include flex-row;
    align-items: baseline;
    gap: 6rpx;
    margin-top: 8rpx;
  }

  &__score {
    font-size: 72rpx;
    font-weight: 800;
    color: #FFFFFF;
    line-height: 1;
  }

  &__score-unit {
    font-size: 28rpx;
    color: rgba(255, 255, 255, 0.8);
  }

  &__tip {
    display: block;
    font-size: 22rpx;
    color: rgba(255, 255, 255, 0.75);
    margin-top: 12rpx;
  }

  &__ring-wrap {
    width: 160rpx;
    height: 160rpx;

    svg {
      width: 100%;
      height: 100%;
    }
  }
}

/* 三项指标行 */
.metrics-row {
  background: $color-card;
  border-radius: $radius-large;
  padding: 28rpx 0;
  @include flex-row;
  margin-bottom: $spacing-module;
  box-shadow: $shadow-card;

  &__item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6rpx;
  }

  &__divider {
    width: 1px;
    height: 60rpx;
    background: $color-border;
  }

  &__icon {
    font-size: 36rpx;
  }

  &__value {
    font-size: 36rpx;
    font-weight: 700;
    color: $color-text-primary;
    line-height: 1.1;
  }

  &__unit {
    font-size: 20rpx;
    color: $color-text-hint;
    margin-top: -4rpx;
  }

  &__label {
    font-size: 22rpx;
    color: $color-text-hint;
  }
}

/* 卡片通用头部 */
.card-header {
  @include flex-between;
  margin-bottom: 20rpx;
}

.card-title {
  font-size: 30rpx;
  font-weight: 600;
  color: $color-text-primary;
}

.card-badge {
  font-size: 24rpx;
  font-weight: 600;
  color: $color-primary;
  background: $color-pink-bg;
  padding: 6rpx 18rpx;
  border-radius: $radius-full;
}

/* 体重当前值 */
.weight-current {
  @include flex-row;
  align-items: baseline;
  gap: 4rpx;

  &__value {
    font-size: 36rpx;
    font-weight: 700;
    color: $color-primary;
  }

  &__unit {
    font-size: 22rpx;
    color: $color-text-hint;
  }
}

.weight-tips {
  margin-top: 16rpx;
  background: $color-pink-bg;
  border-radius: $radius-small;
  padding: 14rpx 20rpx;

  &__text {
    font-size: 22rpx;
    color: $color-primary;
  }
}

/* 连续坚持卡 */
.streak-card {
  background: $color-card;
  border-radius: $radius-large;
  padding: $spacing-card-inner;
  @include flex-between;
  box-shadow: $shadow-card;
  margin-bottom: $spacing-module;

  &__left {
    @include flex-row;
    gap: 16rpx;
    align-items: center;
  }

  &__fire {
    font-size: 52rpx;
  }

  &__row {
    @include flex-row;
    align-items: baseline;
    gap: 4rpx;
  }

  &__days {
    font-size: 56rpx;
    font-weight: 800;
    color: $color-warning;
    line-height: 1;
  }

  &__days-unit {
    font-size: 26rpx;
    color: $color-warning;
  }

  &__label {
    display: block;
    font-size: 22rpx;
    color: $color-text-hint;
    margin-top: 4rpx;
  }

  &__right {
    flex: 1;
    margin-left: 32rpx;
  }

  &__percent {
    font-size: 24rpx;
    font-weight: 600;
    color: $color-text-primary;
  }

  &__bar-row {
    margin: 12rpx 0 8rpx;
  }

  &__bar-track {
    height: 10rpx;
    background: $color-border;
    border-radius: $radius-full;
    overflow: hidden;
  }

  &__bar-fill {
    height: 100%;
    background: linear-gradient(90deg, #FFB340, #FF8F40);
    border-radius: $radius-full;
  }

  &__tip {
    font-size: 20rpx;
    color: $color-text-hint;
  }
}
</style>
