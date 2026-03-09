import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue'),
        meta: { title: '首页', icon: 'House' }
      },
      {
        path: 'apartment',
        name: 'Apartment',
        component: () => import('../views/apartment/ApartmentList.vue'),
        meta: { title: '公寓管理', icon: 'OfficeBuilding' }
      },
      {
        path: 'apartment/add',
        name: 'ApartmentAdd',
        component: () => import('../views/apartment/ApartmentForm.vue'),
        meta: { title: '新增公寓', hidden: true }
      },
      {
        path: 'apartment/edit/:id',
        name: 'ApartmentEdit',
        component: () => import('../views/apartment/ApartmentForm.vue'),
        meta: { title: '编辑公寓', hidden: true }
      },
      {
        path: 'room',
        name: 'Room',
        component: () => import('../views/room/RoomList.vue'),
        meta: { title: '房间管理', icon: 'House' }
      },
      {
        path: 'room/add',
        name: 'RoomAdd',
        component: () => import('../views/room/RoomForm.vue'),
        meta: { title: '新增房间', hidden: true }
      },
      {
        path: 'room/edit/:id',
        name: 'RoomEdit',
        component: () => import('../views/room/RoomForm.vue'),
        meta: { title: '编辑房间', hidden: true }
      },
      {
        path: 'label',
        name: 'Label',
        component: () => import('../views/base/LabelList.vue'),
        meta: { title: '标签管理', icon: 'PriceTag' }
      },
      {
        path: 'facility',
        name: 'Facility',
        component: () => import('../views/base/FacilityList.vue'),
        meta: { title: '配套管理', icon: 'Grid' }
      },
      {
        path: 'fee',
        name: 'Fee',
        component: () => import('../views/base/FeeList.vue'),
        meta: { title: '杂费管理', icon: 'Money' }
      },
      {
        path: 'attr',
        name: 'Attr',
        component: () => import('../views/base/AttrList.vue'),
        meta: { title: '属性管理', icon: 'Setting' }
      },
      {
        path: 'lease-term',
        name: 'LeaseTerm',
        component: () => import('../views/base/LeaseTermList.vue'),
        meta: { title: '租期管理', icon: 'Timer' }
      },
      {
        path: 'payment-type',
        name: 'PaymentType',
        component: () => import('../views/base/PaymentTypeList.vue'),
        meta: { title: '支付方式', icon: 'Wallet' }
      },
      {
        path: 'appointment',
        name: 'Appointment',
        component: () => import('../views/lease/AppointmentList.vue'),
        meta: { title: '看房预约', icon: 'Calendar' }
      },
      {
        path: 'agreement',
        name: 'Agreement',
        component: () => import('../views/lease/AgreementList.vue'),
        meta: { title: '租约管理', icon: 'Document' }
      },
      {
        path: 'user',
        name: 'User',
        component: () => import('../views/user/UserList.vue'),
        meta: { title: '用户管理', icon: 'User' }
      },
      {
        path: 'system-user',
        name: 'SystemUser',
        component: () => import('../views/system/SystemUserList.vue'),
        meta: { title: '管理员管理', icon: 'UserFilled' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - 尚庭公寓管理后台` : '尚庭公寓管理后台'
  const userStore = useUserStore()
  const token = userStore.token || localStorage.getItem('token')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
