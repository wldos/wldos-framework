import * as service from '@/services/user';
import { setAuthority} from "@/utils/authority";

const UserModel = {
  namespace: 'user',
  state: {
    currentUser: {},
    menuData: [],
    adminMenu: [],
    route: {},
    site: {},
    tdk: {},
  },
  effects: {
    * fetch(_, {call, put}) {
      const response = yield call(service.queryUsers);
      yield put({
        type: 'save',
        payload: {
          userInfo: response.userInfo,
          currentAuthority: response.currentAuthority
        },
      });
    },

    * fetchSite(_, {call, put}) {
        const res = yield call(service.querySiteSeo);

        if (res && res.data) {
          yield put({
            type: 'saveSite',
            payload: res.data,
          });
        }
    },

    * fetchCurrent(_, {call, put}) {
      const response = yield call(service.queryCurrent);
      const dyn = yield call(service.fetchDynRoutes);
      if (response && response.data) {
        yield put({
          type: 'saveCurrentUser',
          payload: {...response.data, route: dyn?.data},
        }); // 登录成功，记录用户信息
      } else {
        yield put({
          type: 'saveCurrentUser',
          payload: {
            userInfo: {},
            menu: [],
            currentAuthority: ['guest'],
          },
        });
      }
    },
    * fetchAdminMenu({payload}, {call, put}) {
      const menus = yield call(service.queryMenu, payload);
      yield put({
        type: 'saveMenu',
        payload: menus.data,
      })
    },
    * getDomainRoute({callback}, { select }) {
      const res = yield select((state) => state.user);
      if (callback) {
       callback(res.route);
      }
    },
  },
  reducers: {
    saveCurrentUser(state, {payload}) {
      if (payload)
        setAuthority(payload);
      return {
        ...state, currentUser: payload.userInfo,
        menuData: payload.menu || [],
        route: payload.route || {}
      };
    },

    saveMenu(state, action) {
      return {
        ...state,
        adminMenu: action.payload || []
      };
    },

    saveSite(state, action) {
      return {...state,
        site: action.payload,
      };
    },

    saveTdk(state, action) {
      return {
        ...state,
        tdk: action.payload,
      };
    },

    changeNotifyCount(
      state = {
        currentUser: {},
      },
      action,
    ) {
      return {
        ...state,
        currentUser: {
          ...state.currentUser,
          notifyCount: action.payload.totalCount,
          unreadCount: action.payload.unreadCount,
        },
      };
    },
  },
};
export default UserModel;
