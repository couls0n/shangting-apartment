<template>
  <div class="apartment-form">
    <el-card>
      <template #header>
        <span>{{ isEdit ? '编辑公寓' : '新增公寓' }}</span>
      </template>
      
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px" style="max-width: 800px;">
        <el-form-item label="公寓名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入公寓名称" />
        </el-form-item>
        
        <el-form-item label="所在地区" prop="districtId">
          <el-row :gutter="10">
            <el-col :span="8">
              <el-select v-model="form.provinceId" placeholder="请选择省份" @change="handleProvinceChange">
                <el-option v-for="item in provinceList" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-col>
            <el-col :span="8">
              <el-select v-model="form.cityId" placeholder="请选择城市" @change="handleCityChange">
                <el-option v-for="item in cityList" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-col>
            <el-col :span="8">
              <el-select v-model="form.districtId" placeholder="请选择区县">
                <el-option v-for="item in districtList" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-col>
          </el-row>
        </el-form-item>
        
        <el-form-item label="详细地址" prop="address">
          <el-input v-model="form.address" placeholder="请输入详细地址" />
        </el-form-item>
        
        <el-form-item label="公寓介绍" prop="introduction">
          <el-input v-model="form.introduction" type="textarea" :rows="4" placeholder="请输入公寓介绍" />
        </el-form-item>
        
        <el-form-item label="公寓标签">
          <el-checkbox-group v-model="form.labelIds">
            <el-checkbox v-for="item in labelList" :key="item.id" :label="item.id">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        
        <el-form-item label="公寓配套">
          <el-checkbox-group v-model="form.facilityIds">
            <el-checkbox v-for="item in facilityList" :key="item.id" :label="item.id">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        
        <el-form-item label="杂费信息">
          <el-checkbox-group v-model="form.feeValueIds">
            <el-checkbox v-for="item in feeValueList" :key="item.id" :label="item.id">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="loading">保存</el-button>
          <el-button @click="handleCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getApartmentDetail, saveOrUpdateApartment } from '../../api/apartment'
import { getProvinceList, getCityList, getDistrictList } from '../../api/region'
import { getLabelList } from '../../api/label'
import { getFacilityList } from '../../api/facility'
import { getFeeKeyList, getFeeValueList } from '../../api/fee'

const route = useRoute()
const router = useRouter()
const formRef = ref(null)
const loading = ref(false)

const isEdit = computed(() => !!route.params.id)

const form = reactive({
  id: null,
  name: '',
  provinceId: null,
  cityId: null,
  districtId: null,
  address: '',
  introduction: '',
  labelIds: [],
  facilityIds: [],
  feeValueIds: []
})

const rules = {
  name: [{ required: true, message: '请输入公寓名称', trigger: 'blur' }],
  districtId: [{ required: true, message: '请选择所在地区', trigger: 'change' }],
  address: [{ required: true, message: '请输入详细地址', trigger: 'blur' }]
}

const provinceList = ref([])
const cityList = ref([])
const districtList = ref([])
const labelList = ref([])
const facilityList = ref([])
const feeValueList = ref([])

const fetchProvinceList = async () => {
  provinceList.value = await getProvinceList()
}

const fetchLabelList = async () => {
  labelList.value = await getLabelList()
}

const fetchFacilityList = async () => {
  facilityList.value = await getFacilityList()
}

const fetchFeeList = async () => {
  const feeKeys = await getFeeKeyList()
  const values = []
  for (const key of feeKeys) {
    const vals = await getFeeValueList(key.id)
    values.push(...vals.map(v => ({ ...v, name: `${key.name} - ${v.name}` })))
  }
  feeValueList.value = values
}

const handleProvinceChange = async (val) => {
  form.cityId = null
  form.districtId = null
  cityList.value = []
  districtList.value = []
  if (val) {
    cityList.value = await getCityList(val)
  }
}

const handleCityChange = async (val) => {
  form.districtId = null
  districtList.value = []
  if (val) {
    districtList.value = await getDistrictList(val)
  }
}

const fetchDetail = async () => {
  if (route.params.id) {
    try {
      const data = await getApartmentDetail(route.params.id)
      Object.assign(form, {
        id: data.id,
        name: data.name,
        provinceId: data.provinceId,
        cityId: data.cityId,
        districtId: data.districtId,
        address: data.address,
        introduction: data.introduction,
        labelIds: data.labelIds || [],
        facilityIds: data.facilityIds || [],
        feeValueIds: data.feeValueIds || []
      })
      if (data.provinceId) {
        cityList.value = await getCityList(data.provinceId)
      }
      if (data.cityId) {
        districtList.value = await getDistrictList(data.cityId)
      }
    } catch (error) {
      console.error(error)
    }
  }
}

const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        await saveOrUpdateApartment(form)
        ElMessage.success('保存成功')
        router.push('/apartment')
      } catch (error) {
        console.error(error)
      } finally {
        loading.value = false
      }
    }
  })
}

const handleCancel = () => {
  router.push('/apartment')
}

onMounted(() => {
  fetchProvinceList()
  fetchLabelList()
  fetchFacilityList()
  fetchFeeList()
  fetchDetail()
})
</script>

<style scoped>
.apartment-form {
  padding: 0;
}
</style>
