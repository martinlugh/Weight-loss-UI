<template>
  <view class="profile">
    <view class="profile__status-bar" />

    <!-- 顶部渐变背景区域 -->
    <view class="profile__top-bg">
      <view class="profile__top-bg-fill" />
      <!-- 用户信息区 -->
      <view class="user-info">
        <view class="user-info__avatar">
          <text class="user-info__avatar-emoji">🌸</text>
          <!-- VIP 徽章 -->
          <view class="user-info__vip-badge">
            <text class="user-info__vip-text">VIP</text>
          </view>
        </view>
        <view class="user-info__detail">
          <view class="user-info__name-row">
            <text class="user-info__name">{{ mockUser.nickname }}</text>
            <view class="user-info__cherry">
              <text class="user-info__cherry-icon">🍒</text>
              <text class="user-info__cherry-count">{{ mockUser.cherry }}</text>
            </view>
          </view>
          <text class="user-info__slogan">坚持减脂 {{ mockUser.persistDays }} 天 · 向目标前进中</text>
        </view>
        <view class="user-info__edit" @click="onEditProfile">
          <text class="user-info__edit-text">编辑</text>
        </view>
      </view>
    </view>

    <scroll-view class="profile__scroll" scroll-y enhanced :show-scrollbar="false">
      <view class="profile__content">

        <!-- 目标进度卡 -->
        <BaseCard>
          <view class="card-header">
            <text class="card-title">减重目标</text>
            <text class="goal-percent">{{ mockGoal.progress }}%</text>
          </view>
          <view class="goal-row">
            <view class="goal-item">
              <text class="goal-item__label">当前体重</text>
              <view class="goal-item__value-row">
                <text class="goal-item__value">{{ mockGoal.current }}</text>
                <text class="goal-item__unit">kg</text>
              </view>
            </view>
            <view class="goal-arrow">
              <text class="goal-arrow__text">→</text>
            </view>
            <view class="goal-item goal-item--target">
              <text class="goal-item__label">目标体重</text>
              <view class="goal-item__value-row">
                <text class="goal-item__value goal-item__value--target">{{ mockGoal.target }}</text>
                <text class="goal-item__unit">kg</text>
              </view>
            </view>
            <view class="goal-divider" />
            <view class="goal-item">
              <text class="goal-item__label">已减重</text>
              <view class="goal-item__value-row">
                <text class="goal-item__value goal-item__value--success">{{ mockGoal.lost }}</text>
                <text class="goal-item__unit">kg</text>
              </view>
            </view>
          </view>
          <!-- 进度条 -->
          <view style="margin-top:20rpx;">
            <ProgressBar :percent="mockGoal.progress" :height="14" color="primary" />
          </view>
          <view class="goal-progress-labels">
            <text class="goal-progress-labels__start">起始 {{ mockGoal.start }}kg</text>
            <text class="goal-progress-labels__end">目标 {{ mockGoal.target }}kg</text>
          </view>
        </BaseCard>

        <!-- 快捷入口 -->
        <BaseCard>
          <view class="quick-entries">
            <view
              v-for="entry in quickEntries"
              :key="entry.label"
              class="quick-entry"
              @click="onQuickEntry(entry)"
            >
              <view class="quick-entry__icon-wrap" :style="{ background: entry.bg }">
                <text class="quick-entry__icon">{{ entry.icon }}</text>
              </view>
              <text class="quick-entry__label">{{ entry.label }}</text>
            </view>
          </view>
        </BaseCard>

        <!-- VIP Banner -->
        <view class="vip-banner" @click="onVip">
          <view class="vip-banner__bg" />
          <view class="vip-banner__left">
            <view class="vip-banner__crown">👑</view>
            <view>
              <text class="vip-banner__title">开通 VIP 会员</text>
              <text class="vip-banner__desc">专属计划 · AI 解读 · 无广告体验</text>
            </view>
          </view>
          <view class="vip-banner__btn">
            <text class="vip-banner__btn-text">立即开通</text>
          </view>
        </view>

        <!-- 工具九宫格 -->
        <BaseCard>
          <text class="card-title" style="display:block;margin-bottom:20rpx;">实用工具</text>
          <view class="tool-grid">
            <view
              v-for="tool in toolGrid"
              :key="tool.label"
              class="tool-item"
              @click="onTool(tool)"
            >
              <view class="tool-item__icon-wrap" :style="{ background: tool.bg }">
                <text class="tool-item__icon">{{ tool.icon }}</text>
              </view>
              <text class="tool-item__label">{{ tool.label }}</text>
            </view>
          </view>
        </BaseCard>

        <!-- 服务列表 -->
        <BaseCard>
          <text class="card-title" style="display:block;margin-bottom:4rpx;">服务与帮助</text>
          <view class="service-list">
            <view
              v-for="service in serviceList"
              :key="service.label"
              class="service-item"
              @click="onService(service)"
            >
              <view class="service-item__left">
                <text class="service-item__icon">{{ service.icon }}</text>
                <text class="service-item__label">{{ service.label }}</text>
              </view>
              <text class="service-item__arrow">›</text>
            </view>
          </view>
        </BaseCard>

        <!-- 退出登录 -->
        <view class="logout-btn" @click="onLogout">
          <text class="logout-btn__text">退出登录</text>
        </view>

        <view class="profile__bottom-safe" />
      </view>
    </scroll-view>

    <AppTabBar current="pages/profile/index" />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import BaseCard from '@/components/BaseCard.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import AppTabBar from '@/components/AppTabBar.vue'

// ========================
// Mock 数据
// ========================
const mockUser = ref({
  nickname: '小樱桃',
  cherry: 238,
  persistDays: 18
})

const mockGoal = ref({
  current: 52.6,
  target: 48.0,
  start: 57.2,
  lost: -4.6,
  progress: 65
})

const quickEntries = ref([
  { icon: '⭐', label: '我的收藏', bg: 'rgba(255,179,64,0.15)' },
  { icon: '📋', label: '我的计划', bg: 'rgba(255,92,138,0.12)' },
  { icon: '🏆', label: '成就勋章', bg: 'rgba(142,124,255,0.12)' },
  { icon: '📦', label: '我的订单', bg: 'rgba(107,168,255,0.12)' }
])

const toolGrid = ref([
  { icon: '🥗', label: '饮食分析', bg: 'rgba(52,199,89,0.12)' },
  { icon: '🔥', label: '热量查询', bg: 'rgba(255,107,107,0.12)' },
  { icon: '⚖️', label: '食物称重', bg: 'rgba(255,179,64,0.12)' },
  { icon: '💧', label: '喝水提醒', bg: 'rgba(107,168,255,0.12)' },
  { icon: '🏋️', label: '运动库', bg: 'rgba(255,92,138,0.12)' },
  { icon: '📸', label: '体型记录', bg: 'rgba(142,124,255,0.12)' },
  { icon: '📐', label: '围度记录', bg: 'rgba(52,199,89,0.12)' },
  { icon: '📊', label: '健康报告', bg: 'rgba(255,179,64,0.12)' }
])

const serviceList = ref([
  { icon: '💬', label: '意见反馈' },
  { icon: '❓', label: '帮助中心' },
  { icon: '🎧', label: '联系客服' },
  { icon: 'ℹ️', label: '关于我们' }
])

// ========================
// 方法
// ========================
function onEditProfile() {
  uni.showToast({ title: '编辑资料（开发中）', icon: 'none' })
}

function onQuickEntry(entry) {
  uni.showToast({ title: `${entry.label}（开发中）`, icon: 'none' })
}

function onVip() {
  uni.showToast({ title: '开通 VIP（开发中）', icon: 'none' })
}

function onTool(tool) {
  uni.showToast({ title: `${tool.label}（开发中）`, icon: 'none' })
}

function onService(service) {
  uni.showToast({ title: `${service.label}（开发中）`, icon: 'none' })
}

function onLogout() {
  uni.showModal({
    title: '退出登录',
    content: '确定要退出登录吗？',
    confirmColor: '#FF5C8A',
    success(res) {
      if (res.confirm) {
        uni.showToast({ title: '已退出', icon: 'none' })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
@import '@/styles/theme.scss';

.profile {
  min-height: 100vh;
  background: $color-bg;
  display: flex;
  flex-direction: column;

  &__status-bar {
    height: var(--status-bar-height, 44px);
    background: transparent;
  }

  &__top-bg {
    position: relative;
    padding: 20rpx $spacing-page 40rpx;
    overflow: hidden;
  }

  &__top-bg-fill {
    position: absolute;
    inset: 0;
    @include gradient-primary;
    // 底部圆弧
    border-bottom-left-radius: 48rpx;
    border-bottom-right-radius: 48rpx;
  }

  &__scroll {
    flex: 1;
    height: 0;
    margin-top: -20rpx;
  }

  &__content {
    padding: 0 $spacing-page;
    padding-bottom: calc(#{$tab-bar-height} + 20rpx);
  }

  &__bottom-safe { height: 0; }
}

/* 用户信息区 */
.user-info {
  position: relative;
  z-index: 1;
  @include flex-row;
  gap: 20rpx;
  align-items: center;

  &__avatar {
    position: relative;
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.25);
    @include flex-center;
    border: 3px solid rgba(255, 255, 255, 0.5);
    flex-shrink: 0;
  }

  &__avatar-emoji {
    font-size: 52rpx;
  }

  &__vip-badge {
    position: absolute;
    bottom: -4rpx;
    right: -4rpx;
    background: linear-gradient(135deg, #FFD700, #FFA500);
    border-radius: $radius-full;
    padding: 4rpx 10rpx;
    border: 2px solid #FFFFFF;
  }

  &__vip-text {
    font-size: 16rpx;
    color: #FFFFFF;
    font-weight: 700;
  }

  &__detail {
    flex: 1;
    min-width: 0;
  }

  &__name-row {
    @include flex-row;
    gap: 12rpx;
    margin-bottom: 8rpx;
  }

  &__name {
    font-size: 36rpx;
    font-weight: 700;
    color: #FFFFFF;
  }

  &__cherry {
    @include flex-row;
    gap: 4rpx;
    background: rgba(255, 255, 255, 0.25);
    border-radius: $radius-full;
    padding: 4rpx 12rpx;
  }

  &__cherry-icon { font-size: 20rpx; }

  &__cherry-count {
    font-size: 20rpx;
    color: #FFFFFF;
    font-weight: 600;
  }

  &__slogan {
    font-size: 22rpx;
    color: rgba(255, 255, 255, 0.85);
  }

  &__edit {
    padding: 10rpx 24rpx;
    border: 1px solid rgba(255, 255, 255, 0.6);
    border-radius: $radius-full;
    &:active { opacity: 0.7; }
  }

  &__edit-text {
    font-size: 22rpx;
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

/* 目标进度 */
.goal-percent {
  font-size: 28rpx;
  font-weight: 700;
  color: $color-primary;
}

.goal-row {
  @include flex-row;
  gap: 0;
  justify-content: space-between;
}

.goal-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
  flex: 1;

  &__label {
    font-size: 22rpx;
    color: $color-text-hint;
  }

  &__value-row {
    @include flex-row;
    align-items: baseline;
    gap: 4rpx;
  }

  &__value {
    font-size: 36rpx;
    font-weight: 700;
    color: $color-text-primary;

    &--target { color: $color-primary; }
    &--success { color: $color-success; }
  }

  &__unit {
    font-size: 20rpx;
    color: $color-text-hint;
  }
}

.goal-arrow {
  @include flex-center;
  padding: 0 8rpx;
  padding-top: 20rpx;

  &__text {
    font-size: 28rpx;
    color: $color-text-hint;
  }
}

.goal-divider {
  width: 1px;
  height: 60rpx;
  background: $color-border;
  align-self: center;
  margin: 0 8rpx;
}

.goal-progress-labels {
  @include flex-between;
  margin-top: 10rpx;
}

.goal-progress-labels__start,
.goal-progress-labels__end {
  font-size: 20rpx;
  color: $color-text-hint;
}

/* 快捷入口 */
.quick-entries {
  display: flex;
  justify-content: space-around;
}

.quick-entry {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
  flex: 1;
  &:active { opacity: 0.7; }

  &__icon-wrap {
    width: 88rpx;
    height: 88rpx;
    border-radius: $radius-medium;
    @include flex-center;
  }

  &__icon {
    font-size: 40rpx;
  }

  &__label {
    font-size: 22rpx;
    color: $color-text-body;
  }
}

/* VIP Banner */
.vip-banner {
  position: relative;
  border-radius: $radius-large;
  overflow: hidden;
  @include flex-between;
  padding: $spacing-card-inner;
  margin-bottom: $spacing-module;

  &:active { opacity: 0.9; }

  &__bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #2C2C3E, #3D3452);
  }

  &__left {
    position: relative;
    z-index: 1;
    @include flex-row;
    gap: 20rpx;
    align-items: center;
  }

  &__crown {
    font-size: 48rpx;
  }

  &__title {
    display: block;
    font-size: 30rpx;
    font-weight: 700;
    color: #FFD700;
    margin-bottom: 6rpx;
  }

  &__desc {
    font-size: 20rpx;
    color: rgba(255, 215, 0, 0.7);
  }

  &__btn {
    position: relative;
    z-index: 1;
    background: linear-gradient(135deg, #FFD700, #FFA500);
    border-radius: $radius-button;
    padding: 16rpx 32rpx;
  }

  &__btn-text {
    font-size: 24rpx;
    font-weight: 700;
    color: #FFFFFF;
  }
}

/* 工具九宫格 */
.tool-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
}

.tool-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
  &:active { opacity: 0.7; }

  &__icon-wrap {
    width: 88rpx;
    height: 88rpx;
    border-radius: $radius-medium;
    @include flex-center;
  }

  &__icon {
    font-size: 38rpx;
  }

  &__label {
    font-size: 20rpx;
    color: $color-text-body;
    text-align: center;
  }
}

/* 服务列表 */
.service-list {
  display: flex;
  flex-direction: column;
}

.service-item {
  @include flex-between;
  padding: 28rpx 0;
  border-bottom: 1px solid $color-border;

  &:last-child { border-bottom: none; }
  &:active { opacity: 0.7; }

  &__left {
    @include flex-row;
    gap: 20rpx;
  }

  &__icon {
    font-size: 32rpx;
  }

  &__label {
    font-size: 28rpx;
    color: $color-text-primary;
  }

  &__arrow {
    font-size: 32rpx;
    color: $color-text-hint;
  }
}

/* 退出登录 */
.logout-btn {
  background: $color-card;
  border-radius: $radius-large;
  height: 96rpx;
  @include flex-center;
  margin-bottom: $spacing-module;
  box-shadow: $shadow-card;
  &:active { opacity: 0.7; }

  &__text {
    font-size: 28rpx;
    color: $color-danger;
    font-weight: 500;
  }
}
</style>
