import {extend} from 'umi-request';
import {notification} from 'antd';
import {clearAuthority, setAuthority} from "@/utils/authority";
import wldosStorage from "@/utils/wldostorage";
import {getDomain, getPageQuery} from "@/utils/utils";
import {history} from "umi";
import {stringify} from "querystring";

const guest = "guest";

const codeMessage = {
  200: '服务器成功返回请求的数据。',
  201: '新建或修改数据成功。',
  202: '一个请求已经进入后台排队（异步任务）。',
  204: '删除数据成功。',
  400: '发出的请求有错误，服务器没有进行新建或修改数据的操作。',
  401: '用户没有权限（令牌、用户名、密码错误）。',
  403: '权限不足，访问被禁止。',
  404: '发出的请求针对的是不存在的记录，服务器没有进行操作。',
  406: '请求的格式不可得。',
  410: '请求的资源被永久删除，且不会再得到的。',
  422: '当创建一个对象时，发生一个验证错误。',
  500: '服务器发生错误，请检查服务器。',
  502: '网关错误。',
  503: '服务不可用，服务器暂时过载或维护。',
  504: '网关超时。',
};

const errorHandler = (error) => {
  const {response} = error;

  if (response && response.status) {
    const {status} = response;
    if (response.status === 401) {

      clearAuthority();
      const {redirect} = getPageQuery();
      if (typeof window !== 'undefined' && window.location.pathname !== '/user/login' && !redirect) {
        history.replace({
          pathname: '/user/login',
          search: stringify({
            redirect: window.location.href,
          }),
        });
      }
    } else if (status === 403) {
      if (typeof window !== 'undefined') {
        history.replace({
          pathname: '/403'
        });
      }
    } else {
      const errorText = codeMessage[response.status] || response.statusText;
      const { message} = response;
      notification.error({
        message: `请求异常${status}: ${message} `,
        description: errorText,
      });
    }
  } else if (!response) {
    notification.error({
      description: '您的网络发生异常，无法连接服务器',
      message: '网络异常',
    });
  }
  return response;
};

const req = extend({errorHandler});
req.interceptors.response.use((res, ) => {
  if (res.headers.get("token") && res.headers.get("refresh")) {
    setAuthority(
      {token: {
      accessToken: res.headers.get('token'),
      refresh: res.headers.get('refresh')
      },
    });
  }
  return res;
});

const request = (url, params) => {

  const {method = 'GET'} = params || {};
  const options = {
    method,
    headers: {
      'X-CU-AccessToken-WorldOS': wldosStorage.get('accessToken') || guest,
      'domain-wldos': getDomain(),
      Accept: '*/*',
    },
  };
  if (method === 'GET') {
    Object.assign(options,
      params,
    );
  } else {
    Object.assign(options, {
      data: params.data,
    });
  }

  return req(url, options);
};

const postFile = (url, params) => {
  const formData = new FormData();
  formData.append('file', params);
  return request(url, {method: 'post', data: formData});
};
export {postFile, guest};
export default request;