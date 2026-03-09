<template>
  <div class="room-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>房间列表</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>新增房间
          </el-button>
        </div>
      </template>
      
      <el-form :inline="true" :model="queryParams" class="search-form">
        <el-form-item label="所属公寓">
          <el-select v-model="queryParams.apartmentId" placeholder="请选择公寓" clearable>
            <el-option v-for="item in apartmentList" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="房间号">
          <el-input v-model="queryParams.roomNumber" placeholder="请输入房间号" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
      
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="apartmentName" label="所属公寓" min-width="150" />
        <el-table-column prop="roomNumber" label="房间号" width="100" />
        <el-table-column prop="rent" label="租金(元/月)" width="120" />
        <el-table-column prop="area" label="面积(m²)" width="100" />
        <el-table-column prop="roomType" label="户型" width="100" />
        <el-table-column prop="isRelease" label="发布状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.isRelease === 1 ? 'success' : 'info'">
              {{ row.isRelease === 1 ? '已发布' : '未发布' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
            <el-button 
              :type="row.isRelease === 1 ? 'warning' : 'success'" 
              link 
              @click="handleToggleStatus(row)"
            >
              {{ row.isRelease === 1 ? '下架' : '发布' }}
            </el-button>
            <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <el-pagination
        v-model:current-page="queryParams.current"
        v-model:page-size="queryParams.size"
        :total="total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="fetchData"
        @current-change="fetchData"
        class="pagination"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getRoomList, deleteRoom, updateRoomStatus } from '../../api/room'
import { getApartmentByDistrict } from '../../api/apartment'

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const tableData = ref([])
const total = ref(0)
const apartmentList = ref([])

const queryParams = reactive({
  current: 1,
  size: 10,
  apartmentId: route.query.apartmentId || null,
  roomNumber: ''
})

const fetchData = async () => {
  loading.value = true
  try {
    const data = await getRoomList(queryParams)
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
  queryParams.apartmentId = null
  queryParams.roomNumber = ''
  handleSearch()
}

const handleAdd = () => {
  router.push('/room/add')
}

const handleEdit = (row) => {
  router.push(`/room/edit/${row.id}`)
}

const handleToggleStatus = async (row) => {
  const newStatus = row.isRelease === 1 ? 0 : 1
  try {
    await updateRoomStatus(row.id, newStatus)
    ElMessage.success('操作成功')
    fetchData()
  } catch (error) {
    console.error(error)
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该房间吗？', '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      await deleteRoom(row.id)
      ElMessage.success('删除成功')
      fetchData()
    } catch (error) {
      console.error(error)
    }
  }).catch(() => {})
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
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
  justify-content: flex-end;
}
</style>
