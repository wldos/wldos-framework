import request from '@/utils/request';
import config from '@/utils/config';

const { prefix } = config;

export async function queryUsers() {
  return request(`${prefix}/user/users`);
}
export async function queryCurrent() {
  return request(`${prefix}/user/currentUser`);
}
export async function queryCurAccount() {
  return request(`${prefix}/user/curAccount`);
}
export async function queryMenu() {
  return request(`${prefix}/admin/sys/user/adminMenu`);
}
export async function querySiteSeo() {
  return request(`${prefix}/user/curDomain`);
}
export async function querySiteSlogan() {
  return request(`${prefix}/user/slogan`);
}
export async function queryNotices() {
  return request('/api/notices');
}
