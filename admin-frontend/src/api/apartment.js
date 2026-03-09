import request from '../utils/request'

export function getApartmentList(params) {
  return request.get('/admin/apartment/pageItem', { params })
}

export function getApartmentDetail(id) {
  return request.get('/admin/apartment/getDetailById', { params: { id } })
}

export function saveOrUpdateApartment(data) {
  return request.post('/admin/apartment/saveOrUpdate', data)
}

export function deleteApartment(id) {
  return request.delete('/admin/apartment/removeById', { params: { id } })
}

export function updateApartmentStatus(id, status) {
  return request.post('/admin/apartment/updateReleaseStatusById', null, { params: { id, status } })
}

export function getApartmentByDistrict(id) {
  return request.get('/admin/apartment/listInfoByDistrictId', { params: { id } })
}
