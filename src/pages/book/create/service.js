import request from '@/utils/request';
import config from '@/utils/config';

const { prefix } = config;

export async function addContent(params) {
  return request(`${prefix}/info/add`, {
    method: 'POST',
    data: params,
  });
}
export async function queryDomainCategory() {
  return request(`${prefix}/info/domain/tree`);
}
export async function fetchEnumMap() {
  return request(`${prefix}/info/enum/privacy`);
}
