import request from '../utils/request'

export function getLeaseTermList() {
  return request.get('/admin/term/list')
}

export function saveOrUpdateLeaseTerm(data) {
  return request.post('/admin/term/saveOrUpdate', data)
}

export function deleteLeaseTerm(id) {
  return request.delete('/admin/term/deleteById', { params: { id } })
}
