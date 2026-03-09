import request from '../utils/request'

export function getFeeKeyList() {
  return request.get('/admin/fee/listFeeKey')
}

export function getFeeValueList(id) {
  return request.get('/admin/fee/listFeeValue', { params: { id } })
}

export function saveOrUpdateFeeKey(data) {
  return request.post('/admin/fee/saveOrUpdateFeeKey', data)
}

export function saveOrUpdateFeeValue(data) {
  return request.post('/admin/fee/saveOrUpdateFeeValue', data)
}

export function deleteFeeKey(id) {
  return request.delete('/admin/fee/deleteFeeKey', { params: { id } })
}

export function deleteFeeValue(id) {
  return request.delete('/admin/fee/deleteFeeValue', { params: { id } })
}
