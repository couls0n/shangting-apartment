<template>
  <div class="room-form">
    <el-card>
      <template #header>
        <span>{{ isEdit ? '编辑房间' : '新增房间' }}</span>
      </template>
      
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px" style="max-width: 800px;">
        <el-form-item label="所属公寓" prop="apartmentId">
          <el-select v-model="form.apartmentId" placeholder="请选择公寓" @change="handleApartmentChange">
            <el-option v-for="item in apartmentList" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="房间号" prop="roomNumber">
          <el-input v-model="form.roomNumber" placeholder="请输入房间号" />
        </el-form-item>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="租金" prop="rent">
              <el-input-number v-model="form.rent" :min="0" :precision="2" style="width: 100%;" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="面积" prop="area">
              <el-input-number v-model="form.area" :min="0" :precision="2" style="width: 100%;" />
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="户型">
              <el-input v-model="form.roomType" placeholder="如: 一室一厅" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="朝向">
              <el-input v-model="form.orientation" placeholder="如: 南北通透" />
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-form-item label="房间属性">
          <el-row v-for="(attr, index) in attrList" :key="attr.id" style="margin-bottom: 10px;">
            <el-col :span="6">
              <span>{{ attr.name }}</span>
            </el-col>
            <el-col :span="18">
              <el-select v-model="form.attrValueIds[index]" placeholder="请选择" clearable>
                <el-option v-for="val in attr.attrValueList" :key="val.id" :label="val.name" :value="val.id" />
              </el-select>
            </el-col>
          </el-row>
        </el-form-item>
        
        <el-form-item label="房间配套">
          <el-checkbox-group v-model="form.facilityIds">
            <el-checkbox v-for="item in facilityList" :key="item.id" :label="item.id">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        
        <el-form-item label="房间标签">
          <el-checkbox-group v-model="form.labelIds">
            <el-checkbox v-for="item in labelList" :key="item.id" :label="item.id">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        
        <el-form-item label="租期选择">
          <el-checkbox-group v-model="form.leaseTermIds">
            <el-checkbox v-for="item in leaseTermList" :key="item.id" :label="item.id">
              {{ item.monthCount }}个月
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        
        <el-form-item label="支付方式">
          <el-checkbox-group v-model="form.paymentTypeIds">
            <el-checkbox v-for="item in paymentTypeList" :key="item.id" :label="item.id">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        
        <el-form-item label="房间介绍">
          <el-input v-model="form.introduction" type="textarea" :rows="4" placeholder="请输入房间介绍" />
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
import { getRoomDetail, saveOrUpdateRoom } from '../../api/room'
import { getApartmentList } from '../../api/apartment'
import { getAttrKeyList, getAttrValueList } from '../../api/attr'
import { getFacilityList } from '../../api/facility'
import { getLabelList } from '../../api/label'
import { getLeaseTermList } from '../../api/leaseTerm'
import { getPaymentTypeList } from '../../api/paymentType'

const route = useRoute()
const router = useRouter()
const formRef = ref(null)
const loading = ref(false)

const isEdit = computed(() => !!route.params.id)

const form = reactive({
  id: null,
  apartmentId: null,
  roomNumber: '',
  rent: 0,
  area: 0,
  roomType: '',
  orientation: '',
  introduction: '',
  attrValueIds: [],
  facilityIds: [],
  labelIds: [],
  leaseTermIds: [],
  paymentTypeIds: []
})

const rules = {
  apartmentId: [{ required: true, message: '请选择所属公寓', trigger: 'change' }],
  roomNumber: [{ required: true, message: '请输入房间号', trigger: 'blur' }],
  rent: [{ required: true, message: '请输入租金', trigger: 'blur' }],
  area: [{ required: true, message: '请输入面积', trigger: 'blur' }]
}

const apartmentList = ref([])
const attrList = ref([])
const facilityList = ref([])
const labelList = ref([])
const leaseTermList = ref([])
const paymentTypeList = ref([])

const fetchBaseData = async () => {
  try {
    const [apartments, facilities, labels, leaseTerms, paymentTypes] = await Promise.all([
      getApartmentList({ current: 1, size: 1000 }),
      getFacilityList(),
      getLabelList(),
      getLeaseTermList(),
      getPaymentTypeList()
    ])
    apartmentList.value = apartments.records || apartments || []
    facilityList.value = facilities || []
    labelList.value = labels || []
    leaseTermList.value = leaseTerms || []
    paymentTypeList.value = paymentTypes || []
    
    const attrKeys = await getAttrKeyList()
    const attrs = []
    for (const key of attrKeys) {
      const values = await getAttrValueList(key.id)
      attrs.push({ ...key, attrValueList: values })
    }
    attrList.value = attrs
  } catch (error) {
    console.error(error)
  }
}

const handleApartmentChange = () => {
}

const fetchDetail = async () => {
  if (route.params.id) {
    try {
      const data = await getRoomDetail(route.params.id)
      Object.assign(form, {
        id: data.id,
        apartmentId: data.apartmentId,
        roomNumber: data.roomNumber,
        rent: data.rent,
        area: data.area,
        roomType: data.roomType,
        orientation: data.orientation,
        introduction: data.introduction,
        attrValueIds: data.attrValueIds || [],
        facilityIds: data.facilityIds || [],
        labelIds: data.labelIds || [],
        leaseTermIds: data.leaseTermIds || [],
        paymentTypeIds: data.paymentTypeIds || []
      })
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
        await saveOrUpdateRoom(form)
        ElMessage.success('保存成功')
        router.push('/room')
      } catch (error) {
        console.error(error)
      } finally {
        loading.value = false
      }
    }
  })
}

const handleCancel = () => {
  router.push('/room')
}

onMounted(() => {
  fetchBaseData()
  fetchDetail()
})
</script>

<style scoped>
.room-form {
  padding: 0;
}
</style>
