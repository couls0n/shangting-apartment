<template>
  <div class="agreement-list">
    <el-card>
      <template #header>
        <span>租约列表</span>
      </template>
      
      <el-form :inline="true" :model="queryParams" class="search-form">
        <el-form-item label="租约状态">
          <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
            <el-option label="待签约" :value="1" />
            <el-option label="已签约" :value="2" />
            <el-option label="已到期" :value="3" />
            <el-option label="已取消" :value="4" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
      
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="userName" label="租户姓名" width="100" />
        <el-table-column prop="userPhone" label="联系电话" width="130" />
        <el-table-column prop="apartmentName" label="公寓名称" min-width="150" />
        <el-table-column prop="roomNumber" label="房间号" width="100" />
        <el-table-column prop="leaseStartDate" label="开始日期" width="120" />
        <el-table-column prop="leaseEndDate" label="结束日期" width="120" />
        <el-table-column prop="monthlyRent" label="月租金" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <el-pagination
        v-model:current-page="queryParams.current"
        v-model:page-size="queryParams.size"
        :total="total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        @size-change="fetchData"
        @current-change="fetchData"
        class="pagination"
      />
    </el-card>
    
    <el-dialog v-model="dialogVisible" title="租约详情" width="600px">
      <el-descriptions :column="2" border v-if="currentItem">
        <el-descriptions-item label="租户姓名">{{ currentItem.userName }}</el-descriptions-item>
        <el-descriptions-item label="联系电话">{{ currentItem.userPhone }}</el-descriptions-item>
        <el-descriptions-item label="公寓名称" :span="2">{{ currentItem.apartmentName }}</el-descriptions-item>
        <el-descriptions-item label="房间号">{{ currentItem.roomNumber }}</el-descriptions-item>
        <el-descriptions-item label="月租金">{{ currentItem.monthlyRent }}元</el-descriptions-item>
        <el-descriptions-item label="开始日期">{{ currentItem.leaseStartDate }}</el-descriptions-item>
        <el-descriptions-item label="结束日期">{{ currentItem.leaseEndDate }}</el-descriptions-item>
        <el-descriptions-item label="押金">{{ currentItem.deposit }}元</el-descriptions-item>
        <el-descriptions-item label="支付方式">{{ currentItem.paymentTypeName }}</el-descriptions-item>
        <el-descriptions-item label="状态" :span="2">
          <el-tag :type="getStatusType(currentItem.status)">{{ getStatusText(currentItem.status) }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentItem.remark || '无' }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getAgreementList, getAgreementDetail } from '../../api/agreement'

const loading = ref(false)
const tableData = ref([])
const total = ref(0)
const dialogVisible = ref(false)
const currentItem = ref(null)

const queryParams = reactive({
  current: 1,
  size: 10,
  status: null
})

const fetchData = async () => {
  loading.value = true
  try {
    const data = await getAgreementList(queryParams)
    tableData.value = data.records || []
    total.value = data.total || 0
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  queryParams.current = 1
  fetchData()
}

const handleReset = () => {
  queryParams.status = null
  handleSearch()
}

const handleView = async (row) => {
  try {
    currentItem.value = await getAgreementDetail(row.id)
    dialogVisible.value = true
  } catch (error) {
    console.error(error)
  }
}

const getStatusType = (status) => {
  const types = { 1: 'warning', 2: 'success', 3: 'info', 4: 'danger' }
  return types[status] || 'info'
}

const getStatusText = (status) => {
  const texts = { 1: '待签约', 2: '已签约', 3: '已到期', 4: '已取消' }
  return texts[status] || '未知'
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.search-form {
  margin-bottom: 20px;
}

.pagination {
  margin-top: 20px;
  justify-content: flex-end;
}
</style>
