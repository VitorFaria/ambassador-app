import { api } from '@/services/api'
import type { IAuthenticatedUser } from '@/types/user.interface'
import { createStore } from 'vuex'

export interface RootState {
  appName: string
  user: IAuthenticatedUser | null
  hasCheckedAuth: boolean
}

export default createStore<RootState>({
  state: {
    appName: 'Ambassador Portal',
    user: null,
    hasCheckedAuth: false,
  },
  mutations: {
    setUser(state, user: IAuthenticatedUser | null) {
      state.user = user
    },
    setHasCheckedAuth(state, hasChecked: boolean) {
      state.hasCheckedAuth = hasChecked
    },
    logout(state) {
      state.user = null
      state.hasCheckedAuth = true
    }
  },
  actions: {
    async fetchAuthenticatedUser({ commit }) {
      try {
        const { data } = await api.get<IAuthenticatedUser>('/user')
        commit('setUser', data)
        return data
      } catch (err) {
        commit('setUser', null)
        throw err
      } finally {
        commit('setHasCheckedAuth', true)
      }
    },

    async logout({ commit }) {
      try {
        await api.post('/logout')
      } finally {
        commit('logout')
      }
    }
  },
  getters: {
    appName: (state) => state.appName,
    user: (state) => state.user,
    hasCheckedAuth: (state) => state.hasCheckedAuth,
  },
})
