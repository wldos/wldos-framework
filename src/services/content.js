import request from '@/utils/request';
import config from '@/utils/config';

const { prefix } = config;

export async function getIndustryList() {
  return request(`${prefix}/industry/all`);
}
export async function fetchEnumContType() {
  return request(`${prefix}/industry/enum`);
}
export async function fetchEnumContId() {
  return request(`${prefix}/industry/enumId`);
}
export async function fetchSelectContCode() {
  return request(`${prefix}/industry/select/code`);
}
export async function fetchSelectContId() {
  return request(`${prefix}/industry/select/id`);
}