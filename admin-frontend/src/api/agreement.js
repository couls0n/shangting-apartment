import request from '../utils/request'

export function getAgreementList(params) {
  return request.get('/admin/agreement/page', { params })
}

export function getAgreementDetail(id) {
  return request.get('/admin/agreement/getById', { params: { id } })
}

export function saveOrUpdateAgreement(data) {
  return request.post('/admin/agreement/saveOrUpdate', data)
}
