<template>
  <div class="permission-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>权限列表</span>
          <el-button type="primary">
            <el-icon><Plus /></el-icon>
            新增权限
          </el-button>
        </div>
      </template>

      <el-table :data="tableData" border style="width: 100%">
        <el-table-column type="index" label="序号" width="80" align="center" />
        <el-table-column prop="name" label="名称" width="200" />
        <el-table-column prop="code" label="权限标识" width="250" />
        <el-table-column prop="description" label="描述" />
        <el-table-column label="操作" width="180" fixed="right" align="center">
          <template #default>
            <el-button type="primary" size="small">
              <el-icon><Key /></el-icon>
              分配权限
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const tableData = ref([
  {
    id: 1,
    name: '超级管理员',
    code: 'super_admin',
    description: '拥有系统所有权限'
  },
  {
    id: 2,
    name: '管理员',
    code: 'admin',
    description: '拥有大部分管理权限'
  },
  {
    id: 3,
    name: '人事经理',
    code: 'hr_manager',
    description: '负责人事管理相关权限'
  },
  {
    id: 4,
    name: '普通员工',
    code: 'staff',
    description: '普通员工权限'
  }
])
</script>

<style scoped lang="scss">
.permission-container {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
