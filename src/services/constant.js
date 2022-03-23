import request from '@/utils/request';
import config from '@/utils/config';

const { prefix } = config;

export async function fetchOssUrl() {
  return request(`${prefix}/constant/ossUrl`);
}