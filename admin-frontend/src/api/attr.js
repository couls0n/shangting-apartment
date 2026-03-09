import request from '../utils/request'

export function getAttrKeyList() {
  return request.get('/admin/attr/listAttrKey')
}

export function getAttrValueList(id) {
  return request.get('/admin/attr/listAttrValue', { params: { id } })
}

export function saveOrUpdateAttrKey(data) {
  return request.post('/admin/attr/saveOrUpdateAttrKey', data)
}

export function saveOrUpdateAttrValue(data) {
  return request.post('/admin/attr/saveOrUpdateAttrValue', data)
}

export function deleteAttrKey(id) {
  return request.delete('/admin/attr/deleteAttrKey', { params: { id } })
}

export function deleteAttrValue(id) {
  return request.delete('/admin/attr/deleteAttrValue', { params: { id } })
}
