import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getUserInfo } from '../api/login'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(null)

  function setToken(newToken) {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    localStorage.removeItem('token')
  }

  async function fetchUserInfo() {
    try {
      const data = await getUserInfo()
      userInfo.value = data
      return data
    } catch (error) {
      logout()
      throw error
    }
  }

  return {
    token,
    userInfo,
    setToken,
    logout,
    fetchUserInfo
  }
})
