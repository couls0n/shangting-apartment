import request from '../utils/request'

export function getUserList(params) {
  return request.get('/admin/user/pageItem', { params })
}

export function getUserDetail(id) {
  return request.get('/admin/user/getById', { params: { id } })
}
