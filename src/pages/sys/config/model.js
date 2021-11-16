import { message } from 'antd';
import { fakeSubmitForm } from './service';

const Model = {
  namespace: 'options',
  state: {},
  effects: {
    *submitOptions({ payload }, { call }) {
      yield call(fakeSubmitForm, payload);
      message.success('提交成功');
    },
  },
};
export default Model;
