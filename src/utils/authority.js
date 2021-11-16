import {reloadAuthorized} from './Authorized';
import wldosStorage from "@/utils/wldostorage";

export function getAuthority(str = 'guest') {
  const authorityString =
    typeof str === 'undefined' && wldosStorage ? wldosStorage.get('wldos-authority') : str;

  let authority;

  try {
    if (authorityString) {
      authority = JSON.parse(authorityString);
    } else {
      authority = ['guest'];
    }
  } catch (e) {
    authority = authorityString;
  }

  if (typeof authority === 'string') {
    return [authority];
  }

  return authority;
}

export function setAuthority(response) {
  const inHalfHours = response?.token?.refresh?? 30;
  
  if (response.currentAuthority) {
    const {currentAuthority: authority} = response;
    const proAuthority = typeof authority === 'string' ? [authority] : authority;
    wldosStorage.set('wldos-authority', JSON.stringify(proAuthority), inHalfHours);
  }

  if (response.token && response.token.accessToken /* && response.token.accessToken !== wldosStorage.get('accessToken') */)
    wldosStorage.set('accessToken', response.token.accessToken, inHalfHours);

  reloadAuthorized();
}

export function clearAuthority() {

  wldosStorage.remove('accessToken');
  wldosStorage.remove('wldos-authority');

  reloadAuthorized();
}
