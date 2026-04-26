import { createSSRApp } from 'vue'
import App from './App.vue'

// 创建 SSR 应用实例（Uniapp 要求使用 createSSRApp）
export function createApp() {
  const app = createSSRApp(App)
  return { app }
}
