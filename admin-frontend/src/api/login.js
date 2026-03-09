import request from '../utils/request'

export function getCaptcha() {
  return request.get('/admin/login/captcha')
}

export function login(data) {
  return request.post('/admin/login', data)
}

export function getUserInfo() {
  return request.get('/admin/info')
}
