import request from '../utils/request'

export function getRoomList(params) {
  return request.get('/admin/room/pageItem', { params })
}

export function getRoomDetail(id) {
  return request.get('/admin/room/getDetailById', { params: { id } })
}

export function saveOrUpdateRoom(data) {
  return request.post('/admin/room/saveOrUpdate', data)
}

export function deleteRoom(id) {
  return request.delete('/admin/room/removeById', { params: { id } })
}

export function updateRoomStatus(id, status) {
  return request.post('/admin/room/updateReleaseStatusById', null, { params: { id, status } })
}

export function getRoomByApartment(id) {
  return request.get('/admin/room/listBasicByApartmentId', { params: { id } })
}
