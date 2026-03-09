import request from '../utils/request'

export function getLabelList() {
  return request.get('/admin/label/list')
}

export function saveOrUpdateLabel(data) {
  return request.post('/admin/label/saveOrUpdate', data)
}

export function deleteLabel(id) {
  return request.delete('/admin/label/deleteById', { params: { id } })
}
