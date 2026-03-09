import request from '../utils/request'

export function getFacilityList() {
  return request.get('/admin/facility/list')
}

export function saveOrUpdateFacility(data) {
  return request.post('/admin/facility/saveOrUpdate', data)
}

export function deleteFacility(id) {
  return request.delete('/admin/facility/deleteById', { params: { id } })
}
