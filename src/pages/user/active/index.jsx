import React, {useEffect, useState} from 'react';
import {verifyUser} from "@/pages/user/active/service";
import {message} from "antd";
import {history} from "umi";
import {getPageQuery} from "@/utils/utils";

const ActiveUser = (props) => {
  const {
    match: { params }
  } = props;

  const [actStatus, setStatus] = useState(undefined);

  useEffect(async () => {
    if (params?.verify) {
      const res = await verifyUser({verify: params.verify});
      const {status, news} = res?.data?? {};
      setStatus(status);

      if (status === 'error') {
        message.warn(news);
        return;
      }

      message.success(news).then(
        () => {
          const urlParams = new URL(window.location.href);
          const query = getPageQuery();

          let {redirect} = query;

          if (redirect) {
            const redirectUrlParams = new URL(redirect);

            if (redirectUrlParams.origin === urlParams.origin) {
              redirect = redirect.substr(urlParams.origin.length);

              if (redirect.match(/^\/.*#/)) {
                redirect = redirect.substr(redirect.indexOf('#') + 1);
              }
            } else {
              window.location.href = '/';
            }
          }

          history.replace(redirect || '/');
      });
    }
  }, []);

  return (
    <div align='center'>actStatus && {actStatus === 'ok' ? '激活成功，自动跳转中……' : '激活失败，请重新激活'}</div>
  );
};

export default ActiveUser;
