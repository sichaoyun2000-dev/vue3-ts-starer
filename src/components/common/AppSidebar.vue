<template>
  <div class="app-sidebar">
    <div class="sidebar-logo">
      <el-icon :size="collapsed ? 32 : 40"><Odometer /></el-icon>
      <span v-if="!collapsed" class="logo-text">Vue3 Admin</span>
    </div>
    <el-menu
      :default-active="activeMenu"
      :collapse="collapsed"
      :collapse-transition="false"
      class="sidebar-menu"
      background-color="#304156"
      text-color="#bfcbd9"
      active-text-color="#409eff"
      router
    >
      <el-menu-item index="/home">
        <el-icon><House /></el-icon>
        <template #title>首页</template>
      </el-menu-item>
      <el-sub-menu index="/user">
        <template #title>
          <el-icon><User /></el-icon>
          <span>用户管理</span>
        </template>
        <el-menu-item index="/user">用户列表</el-menu-item>
        <el-menu-item index="/user/permission">权限列表</el-menu-item>
        <el-menu-item index="/user/profile">个人中心</el-menu-item>
      </el-sub-menu>
      <el-menu-item index="/page-preview">
        <el-icon><Document /></el-icon>
        <template #title>页面预览</template>
      </el-menu-item>
      <el-menu-item index="/product">
        <el-icon><Goods /></el-icon>
        <template #title>商品管理</template>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
interface Props {
  collapsed: boolean
}

defineProps<Props>()

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<style scoped lang="scss">
.app-sidebar {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;

  .sidebar-logo {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 60px;
    padding: 0 16px;
    background-color: #263445;
    color: #fff;
    gap: 12px;

    .logo-text {
      font-size: 18px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
    }
  }

  .sidebar-menu {
    flex: 1;
    border-right: none;

    :deep(.el-menu-item),
    :deep(.el-sub-menu__title) {
      height: 50px;
      line-height: 50px;
    }
  }
}
</style>
