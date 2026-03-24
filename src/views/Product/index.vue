<template>
  <div class="product-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>商品管理</span>
          <el-button type="primary">
            <el-icon><Plus /></el-icon>
            新增商品
          </el-button>
        </div>
      </template>

      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="商品名">
          <el-input v-model="searchForm.productName" placeholder="请输入商品名称" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态">
            <el-option label="全部" value="" />
            <el-option label="上架" value="1" />
            <el-option label="下架" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="handleReset">
            <el-icon><Refresh /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>

      <el-table :data="tableData" border style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="productName" label="商品名" min-width="200" />
        <el-table-column prop="price" label="价格" width="120" align="right">
          <template #default="{ row }">
            ¥{{ row.price?.toFixed(2) || '0.00' }}
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" width="100" align="right">
          <template #default="{ row }">
            <span :class="{ 'low-stock': row.stock > 0 && row.stock < 10, 'out-stock': row.stock === 0 }">{{ row.stock }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'info'">
              {{ row.status === 1 ? '上架' : '下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default>
            <el-button type="primary" link size="small">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button type="danger" link size="small">
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="pagination.total"
        layout="total, sizes, prev, pager, next, jumper"
        class="pagination"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
interface Product {
  id: number
  productName: string
  price: number
  stock: number
  status: number
  createTime: string
}

const searchForm = reactive({
  productName: '',
  status: ''
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 85
})

const tableData = ref<Product[]>([
  {
    id: 1,
    productName: 'iPhone 15 Pro Max',
    price: 9999.00,
    stock: 50,
    status: 1,
    createTime: '2024-01-15 10:00:00'
  },
  {
    id: 2,
    productName: 'MacBook Pro 14英寸',
    price: 14999.00,
    stock: 20,
    status: 1,
    createTime: '2024-01-16 14:30:00'
  },
  {
    id: 3,
    productName: 'AirPods Pro 2',
    price: 1899.00,
    stock: 5,
    status: 1,
    createTime: '2024-01-17 09:20:00'
  },
  {
    id: 4,
    productName: 'iPad Air',
    price: 4799.00,
    stock: 35,
    status: 1,
    createTime: '2024-01-18 16:45:00'
  },
  {
    id: 5,
    productName: 'Apple Watch Ultra',
    price: 6499.00,
    stock: 0,
    status: 0,
    createTime: '2024-01-19 11:10:00'
  },
  {
    id: 6,
    productName: 'Magic Keyboard',
    price: 899.00,
    stock: 15,
    status: 1,
    createTime: '2024-01-20 08:30:00'
  }
])

function handleSearch() {
  console.log('search', searchForm)
}

function handleReset() {
  searchForm.productName = ''
  searchForm.status = ''
}

function handleSizeChange(size: number) {
  pagination.pageSize = size
  pagination.page = 1
  // TODO: 调用API重新获取数据
  console.log('page size changed:', size)
}

function handleCurrentChange(page: number) {
  pagination.page = page
  // TODO: 调用API重新获取数据
  console.log('current page changed:', page)
}
</script>

<style scoped lang="scss">
.product-container {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .search-form {
    margin-bottom: 20px;
  }

  .pagination {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }

  .low-stock {
    color: #e6a23c;
    font-weight: 500;
  }

  .out-stock {
    color: #f56c6c;
    font-weight: 500;
  }
}
</style>
