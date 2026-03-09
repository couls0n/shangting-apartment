import request from '../utils/request'

export function getAppointmentList(params) {
  return request.get('/admin/appointment/pageItem', { params })
}

export function getAppointmentDetail(id) {
  return request.get('/admin/appointment/getDetailById', { params: { id } })
}
