import request from '@/utils/request';
import config from '@/utils/config';

const { prefix } = config;
export async function queryCodeUrl(authType) {
  return request(`${prefix}/oauth/code/${authType}`);
}
