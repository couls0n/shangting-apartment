<template>
  <div class="fee-list">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>杂费项目</span>
              <el-button type="primary" size="small" @click="handleAddKey">新增</el-button>
            </div>
          </template>
          <el-table :data="feeKeyList" v-loading="keyLoading" size="small">
            <el-table-column prop="name" label="名称" />
            <el-table-column label="操作" width="100">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleEditKey(row)">编辑</el-button>
                <el-button type="danger" link size="small" @click="handleDeleteKey(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :span="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>杂费值 - {{ currentKey?.name || '请选择项目' }}</span>
              <el-button type="primary" size="small" @click="handleAddValue" :disabled="!currentKey">新增</el-button>
            </div>
          </template>
          <el-table :data="feeValueList" v-loading="valueLoading" size="small">
            <el-table-column prop="name" label="名称" />
            <el-table-column prop="unit" label="单位" />
            <el-table-column label="操作" width="100">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleEditValue(row)">编辑</el-button>
                <el-button type="danger" link size="small" @click="handleDeleteValue(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    
    <el-dialog v-model="keyDialogVisible" :title="isEditKey ? '编辑项目' : '新增项目'" width="400px">
      <el-form ref="keyFormRef" :model="keyForm" :rules="keyRules" label-width="80px">
        <el-form-item label="项目名称" prop="name">
          <el-input v-model="keyForm.name" placeholder="请输入项目名称" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="keyDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitKey" :loading="submitLoading">确定</el-button>
      </template>
    </el-dialog>
    
    <el-dialog v-model="valueDialogVisible" :title="isEditValue ? '编辑值' : '新增值'" width="400px">
      <el-form ref="valueFormRef" :model="valueForm" :rules="valueRules" label-width="80px">
        <el-form-item label="名称" prop="name">
          <el-input v-model="valueForm.name" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="单位" prop="unit">
          <el-input v-model="valueForm.unit" placeholder="请输入单位" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="valueDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitValue" :loading="submitLoading">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  getFeeKeyList, getFeeValueList, 
  saveOrUpdateFeeKey, saveOrUpdateFeeValue,
  deleteFeeKey, deleteFeeValue 
} from '../../api/fee'

const keyLoading = ref(false)
const valueLoading = ref(false)
const submitLoading = ref(false)
const feeKeyList = ref([])
const feeValueList = ref([])
const currentKey = ref(null)

const keyDialogVisible = ref(false)
const valueDialogVisible = ref(false)
const isEditKey = ref(false)
const isEditValue = ref(false)
const keyFormRef = ref(null)
const valueFormRef = ref(null)

const keyForm = reactive({ id: null, name: '' })
const valueForm = reactive({ id: null, feeKeyId: null, name: '', unit: '' })

const keyRules = { name: [{ required: true, message: '请输入项目名称', trigger: 'blur' }] }
const valueRules = { 
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  unit: [{ required: true, message: '请输入单位', trigger: 'blur' }]
}

const fetchFeeKeyList = async () => {
  keyLoading.value = true
  try {
    feeKeyList.value = await getFeeKeyList()
    if (feeKeyList.value.length > 0 && !currentKey.value) {
      currentKey.value = feeKeyList.value[0]
      fetchFeeValueList()
    }
  } catch (error) {
    console.error(error)
  } finally {
    keyLoading.value = false
  }
}

const fetchFeeValueList = async () => {
  if (!currentKey.value) return
  valueLoading.value = true
  try {
    feeValueList.value = await getFeeValueList(currentKey.value.id)
  } catch (error) {
    console.error(error)
  } finally {
    valueLoading.value = false
  }
}

const handleAddKey = () => {
  isEditKey.value = false
  Object.assign(keyForm, { id: null, name: '' })
  keyDialogVisible.value = true
}

const handleEditKey = (row) => {
  isEditKey.value = true
  Object.assign(keyForm, { id: row.id, name: row.name })
  keyDialogVisible.value = true
}

const handleSubmitKey = async () => {
  if (!keyFormRef.value) return
  await keyFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        await saveOrUpdateFeeKey(keyForm)
        ElMessage.success('保存成功')
        keyDialogVisible.value = false
        fetchFeeKeyList()
      } catch (error) {
        console.error(error)
      } finally {
        submitLoading.value = false
      }
    }
  })
}

const handleDeleteKey = (row) => {
  ElMessageBox.confirm('确定要删除该项目吗？', '提示', { type: 'warning' })
    .then(async () => {
      await deleteFeeKey(row.id)
      ElMessage.success('删除成功')
      if (currentKey.value?.id === row.id) {
        currentKey.value = null
        feeValueList.value = []
      }
      fetchFeeKeyList()
    }).catch(() => {})
}

const handleAddValue = () => {
  isEditValue.value = false
  Object.assign(valueForm, { id: null, feeKeyId: currentKey.value.id, name: '', unit: '' })
  valueDialogVisible.value = true
}

const handleEditValue = (row) => {
  isEditValue.value = true
  Object.assign(valueForm, { id: row.id, feeKeyId: currentKey.value.id, name: row.name, unit: row.unit })
  valueDialogVisible.value = true
}

const handleSubmitValue = async () => {
  if (!valueFormRef.value) return
  await valueFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        await saveOrUpdateFeeValue(valueForm)
        ElMessage.success('保存成功')
        valueDialogVisible.value = false
        fetchFeeValueList()
      } catch (error) {
        console.error(error)
      } finally {
        submitLoading.value = false
      }
    }
  })
}

const handleDeleteValue = (row) => {
  ElMessageBox.confirm('确定要删除该值吗？', '提示', { type: 'warning' })
    .then(async () => {
      await deleteFeeValue(row.id)
      ElMessage.success('删除成功')
      fetchFeeValueList()
    }).catch(() => {})
}

onMounted(() => {
  fetchFeeKeyList()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
