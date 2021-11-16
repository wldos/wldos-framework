import request from '@/utils/request';
import config from '@/utils/config';

const { prefix } = config;

export async function queryPage(params) {
  return request(`${prefix}/admin/cms/post/chapter`, {
    params,
  });
}
export async function publishEntity(params) {
  return request(`${prefix}/admin/cms/post/publish`, {
    method: 'POST',
    data: params,
  });
}
export async function offlineEntity(params) {
  return request(`${prefix}/admin/cms/post/offline`, {
    method: 'POST',
    data: params,
  });
}
export async function removeEntity(params) {
  return request(`${prefix}/admin/cms/post/delete`, {
    method: 'DELETE',
    data: params,
  });
}
export async function removeEntities(params) {
  return request(`${prefix}/admin/cms/post/deletes`, {
    method: 'DELETE',
    data: params,
  });
}