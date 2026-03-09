import request from '../utils/request'

export function getPaymentTypeList() {
  return request.get('/admin/payment/list')
}

export function saveOrUpdatePaymentType(data) {
  return request.post('/admin/payment/saveOrUpdate', data)
}

export function deletePaymentType(id) {
  return request.delete('/admin/payment/deleteById', { params: { id } })
}
