import request from '../utils/request'

export function getRegionTree() {
  return request.get('/admin/region/tree')
}

export function getProvinceList() {
  return request.get('/admin/region/listProvince')
}

export function getCityList(id) {
  return request.get('/admin/region/listCity', { params: { id } })
}

export function getDistrictList(id) {
  return request.get('/admin/region/listDistrict', { params: { id } })
}
