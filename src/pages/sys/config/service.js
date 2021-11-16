import request from '@/utils/request';
import config from '@/utils/config';

const { prefix } = config;

export async function fakeSubmitForm(params) {
  return request('/api/forms', {
    method: 'POST',
    data: params,
  });
}
export async function getOrgList() {
  return request(`${prefix}/admin/sys/org/platOrg`);
}
export async function getSysOptions() {
  return request(`${prefix}/admin/sys/options`);
}

