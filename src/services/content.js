import request from '@/utils/request';
import config from '@/utils/config';

const { prefix } = config;

export async function getContentList() {
  return request(`${prefix}/content/all`);
}
export async function fetchEnumContType() {
  return request(`${prefix}/content/enum`);
}
export async function fetchEnumContId() {
  return request(`${prefix}/content/enumId`);
}
export async function fetchSelectContCode() {
  return request(`${prefix}/content/select/code`);
}
export async function fetchSelectContId() {
  return request(`${prefix}/content/select/id`);
}