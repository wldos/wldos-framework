import request from '@/utils/request';
import config from '@/utils/config';

const { prefix } = config;

export async function queryPage(params) {
  return request(`${prefix}/admin/cms/category`, {
    params,
  });
}
export async function removeEntity(params) {
  return request(`${prefix}/admin/cms/category/delete`, {
    method: 'DELETE',
    data: params,
  });
}
export async function removeEntitys(params) {
  return request(`${prefix}/admin/cms/category/deletes`, {
    method: 'DELETE',
    data: params,
  });
}
export async function addEntity(params) {
  return request(`${prefix}/admin/cms/category/add`, {
    method: 'POST',
    data: params,
  });
}
export async function updateEntity(params) {
  return request(`${prefix}/admin/cms/category/update`, {
    method: 'POST',
    data: params,
  });
}
export async function getContentList() {
  return request(`${prefix}/cms/content/all`);
}
export async function getCategoryList() {
  return request(`${prefix}/cms/category/all`);
}
