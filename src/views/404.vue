<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <div class="error-code">404</div>
      <div class="error-message">页面不存在</div>
      <div class="error-description">抱歉，您访问的页面不存在或已被移除</div>
      <div class="error-actions">
        <el-button type="primary" @click="goHome">
          <el-icon><House /></el-icon>
          返回首页
        </el-button>
        <el-button @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
          返回上一页
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push('/')
}

function goBack() {
  router.back()
}
</script>

<style scoped lang="scss">
.not-found-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background-color: #f5f7fa;
}

.not-found-content {
  text-align: center;
  padding: 40px;

  .error-code {
    font-size: 160px;
    font-weight: 700;
    line-height: 1;
    color: #409eff;
    text-shadow: 4px 4px 0 rgba(0, 0, 0, 0.1);
  }

  .error-message {
    margin-top: 20px;
    font-size: 32px;
    font-weight: 600;
    color: #303133;
  }

  .error-description {
    margin-top: 12px;
    font-size: 16px;
    color: #909399;
  }

  .error-actions {
    margin-top: 40px;
    display: flex;
    gap: 16px;
    justify-content: center;
  }
}
</style>
