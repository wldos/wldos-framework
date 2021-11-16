import {parse, stringify} from 'querystring';
import {matchRoutes} from "react-router-config";
import {history} from "umi";
import AvatarList from "@/components/AvatarList";
import React from "react";
import * as CryptoJS from "crypto-js/crypto-js";

/* eslint no-useless-escape:0 import/prefer-default-export:0 */
const reg = /(((^https?:(?:\/\/)?)(?:[-;:&=\+\$,\w]+@)?[A-Za-z0-9.-]+(?::\d+)?|(?:www.|[-;:&=\+\$,\w]+@)[A-Za-z0-9.-]+)((?:\/[\+~%\/.\w-_]*)?\??(?:[-\+=&;%@.\w_]*)#?(?:[\w]*))?)$/;
export const isUrl = (path) => reg.test(path);

export const getPageQuery = () => parse(window.location.href.split('?')[1]);
export const getHome = () => {
    return '/';
};

export const isHome = (pathname) => {
  return pathname === getHome();
};

export function getRouteAuthority(path, routerData) {
    const routes = matchRoutes(routerData, path);
    let authorities = [];
    routes.forEach(item => {
        if (Array.isArray(item.route.authority)) {
            authorities = authorities.concat(item.route.authority);
        } else if (typeof item.route.authority === 'string') {
            authorities.push(item.route.authority);
        }
    });

    return authorities;
}

export function isServer() {
  return typeof window === 'undefined';
}

export const redirectReq = (path) => {
    const {redirect} = getPageQuery();

    if (!isServer() && window.location.pathname !== path && !redirect) {
        history.replace({
            pathname: path,
            search: stringify({
                redirect: window.location.href,
            }),
        });
    }
};

export function getDomain() {
  if (!isServer()) {
    return window.location.hostname;
  }
  return '';
}

export function subStr(str, start, n) {
  if (!str) {
    return '';
  }
  if (str.replace(/[\u4e00-\u9fa5]/g, '**').length <= n) {
    return str;
  }
  let len = 0;
  let tmpStr = '';
  for (let i = start; i < str.length; i += 1) {
    if (/[\u4e00-\u9fa5]/.test(str[i])) {
      len += 2;
    } else {
      len += 1;
    }
    if (len > n) {
      break;
    } else {
      tmpStr += str[i];
    }
  }
  return tmpStr;
}

export function genCrumbs(crumbs = [], tailName='') {
  const bcs = [];
  const page = tailName && {path: '#', breadcrumbName: tailName,};
  bcs.push(...crumbs);
  if (page)
    bcs.push(page);

  return bcs;
}

export function genTdkCrumbs(data = {seoCrumbs: {title: '', keywords: '', description: '', crumbs: []}}, dispatch, tailName = '', titlePrefix = '') {
  const { seoCrumbs: {title = '', keywords = '', description = '', crumbs = []} } = data;
  const bcs = genCrumbs(crumbs, tailName);
  if (dispatch) {
    dispatch({
      type: 'user/saveTdk',
      payload: {title: `${titlePrefix}${title}`, keywords, description, crumbs: bcs}
    });
  }
}

export const genAvatars = (id = '', members = []) => {
  const temp = [];
  for (let i = 0, len = members.length; i < len; i += 1) {
    const member = members[i];
    temp.push((<AvatarList.Item
      key={`${id}-${i}`}
      src={member.avatar}
      tips={member.name}
    />));
  }
  return temp;
};

export const encryptByAES = (un, ps) => {
  const now = new Date();
  const day = now.getDate() < 10 ? `0${now.getDate()}` : now.getDate();
  const firstName = JSON.parse(JSON.stringify(un)).charAt(0);
  const secondName = JSON.parse(JSON.stringify(un)).charAt(1);
  const key = `${firstName}WLDOS-SYSTEM${secondName}${day}`;
  const keyHex = CryptoJS.enc.Utf8.parse(key);
  const encrypted = CryptoJS.AES.encrypt(ps, keyHex, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7
  });
  return encrypted.toString();
};