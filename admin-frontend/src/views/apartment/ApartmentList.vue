<template>
  <div class="apartment-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>公寓列表</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>新增公寓
          </el-button>
        </div>
      </template>
      
      <el-form :inline="true" :model="queryParams" class="search-form">
        <el-form-item label="省份">
          <el-select v-model="queryParams.provinceId" placeholder="请选择省份" clearable @change="handleProvinceChange">
            <el-option v-for="item in provinceList" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="城市">
          <el-select v-model="queryParams.cityId" placeholder="请选择城市" clearable @change="handleCityChange">
            <el-option v-for="item in cityList" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="区县">
          <el-select v-model="queryParams.districtId" placeholder="请选择区县" clearable>
            <el-option v-for="item in districtList" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="公寓名称">
          <el-input v-model="queryParams.name" placeholder="请输入公寓名称" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
      
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="公寓名称" min-width="150" />
        <el-table-column prop="provinceName" label="省份" width="100" />
        <el-table-column prop="cityName" label="城市" width="100" />
        <el-table-column prop="districtName" label="区县" width="100" />
        <el-table-column prop="address" label="详细地址" min-width="200" />
        <el-table-column prop="totalRoomCount" label="房间数" width="80" />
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
            <el-button type="primary" link @click="handleRoom(row)">房间</el-button>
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
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getApartmentList, deleteApartment, updateApartmentStatus } from '../../api/apartment'
import { getProvinceList, getCityList, getDistrictList } from '../../api/region'

const router = useRouter()
const loading = ref(false)
const tableData = ref([])
const total = ref(0)
const provinceList = ref([])
const cityList = ref([])
const districtList = ref([])

const queryParams = reactive({
  current: 1,
  size: 10,
  provinceId: null,
  cityId: null,
  districtId: null,
  name: ''
})

const fetchData = async () => {
  loading.value = true
  try {
    const data = await getApartmentList(queryParams)
    tableData.value = data.records || []
    total.value = data.total || 0
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const fetchProvinceList = async () => {
  try {
    provinceList.value = await getProvinceList()
  } catch (error) {
    console.error(error)
  }
}

const handleProvinceChange = async (val) => {
  queryParams.cityId = null
  queryParams.districtId = null
  cityList.value = []
  districtList.value = []
  if (val) {
    cityList.value = await getCityList(val)
  }
}

const handleCityChange = async (val) => {
  queryParams.districtId = null
  districtList.value = []
  if (val) {
    districtList.value = await getDistrictList(val)
  }
}

const handleSearch = () => {
  queryParams.current = 1
  fetchData()
}

const handleReset = () => {
  queryParams.provinceId = null
  queryParams.cityId = null
  queryParams.districtId = null
  queryParams.name = ''
  cityList.value = []
  districtList.value = []
  handleSearch()
}

const handleAdd = () => {
  router.push('/apartment/add')
}

const handleEdit = (row) => {
  router.push(`/apartment/edit/${row.id}`)
}

const handleRoom = (row) => {
  router.push({ path: '/room', query: { apartmentId: row.id } })
}

const handleToggleStatus = async (row) => {
  const newStatus = row.isRelease === 1 ? 0 : 1
  try {
    await updateApartmentStatus(row.id, newStatus)
    ElMessage.success('操作成功')
    fetchData()
  } catch (error) {
    console.error(error)
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该公寓吗？', '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      await deleteApartment(row.id)
      ElMessage.success('删除成功')
      fetchData()
    } catch (error) {
      console.error(error)
    }
  }).catch(() => {})
}

onMounted(() => {
  fetchData()
  fetchProvinceList()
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
