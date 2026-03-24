<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-header">
        <h1 class="login-title">Vue3 Admin</h1>
        <p class="login-subtitle">欢迎使用 Vue3 + TypeScript 管理系统</p>
      </div>

      <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules" class="login-form" @keyup.enter="handleLogin">
        <el-form-item prop="username">
          <el-input v-model="loginForm.username" placeholder="请输入用户名" :prefix-icon="User" size="large" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            :prefix-icon="Lock"
            size="large"
            show-password
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="large" class="login-button" :loading="loading" @click="handleLogin">
            登录
          </el-button>
        </el-form-item>
      </el-form>
      <div class="login-footer">
        <p>测试账号：admin / 123456</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'

import { ElMessage } from 'element-plus'

import { User, Lock } from '@element-plus/icons-vue'

import { useUserStore } from '@/stores/modules/user'

import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()
const route = useRoute()

const userStore = useUserStore()

const loginFormRef = ref<FormInstance>()

const loading = ref(false)

const loginForm = reactive({
  username: '',

  password: ''
})

const loginRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },

    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于 6 个字符', trigger: 'blur' }
  ]
}

async function handleLogin() {
  if (!loginFormRef.value) return
  await loginFormRef.value.validate(async valid => {
    if (valid) {
      loading.value = true

      try {
        // 模拟登录请求
        await new Promise(resolve => setTimeout(resolve, 1000))

        // 模拟登录成功
        const mockToken = 'mock-token-' + Date.now()
        const mockUserInfo = {
          id: 1,
          username: loginForm.username,
          nickname: '管理员',
          avatar: '',
          email: 'admin@example.com',

          roles: ['admin'],
          permissions: ['*']
        }

        userStore.login(mockToken, mockUserInfo)
        ElMessage.success('登录成功')

        const redirect = (route.query.redirect as string) || '/'
        router.push(redirect)
      } catch (error) {
        ElMessage.error('登录失败，请重试')
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style scoped lang="scss">
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: blue;
}

.login-box {
  width: 400px;

  padding: 40px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;

  .login-title {
    font-size: 28px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 8px;
  }

  .login-subtitle {
    font-size: 14px;
    color: #909399;
  }
}

.login-form {
  .login-button {
    width: 100%;
  }
}

.login-footer {
  text-align: center;
  margin-top: 24px;
  color: #909399;
  font-size: 14px;
}
</style>
