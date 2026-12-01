import { createStore } from 'vuex'

export interface RootState {
  portalName: string
}

export default createStore<RootState>({
  state: {
    portalName: 'Ambassador Portal',
  },
  getters: {
    portalName: (state) => state.portalName,
  },
})
