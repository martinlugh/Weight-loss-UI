<script>
export default {
  onLaunch() {
    // 应用启动
  },
  onShow() {
    // 应用显示
  },
  onHide() {
    // 应用隐藏
  }
}
</script>

<style lang="scss">
/* 全局重置样式 */
page {
  background-color: #F8F8FA;
  font-family: -apple-system, 'PingFang SC', 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* 通用点击态 */
.cu-btn:active,
button:active {
  opacity: 0.8;
  transform: scale(0.98);
}
</style>
