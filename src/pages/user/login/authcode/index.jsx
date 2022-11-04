import React, {useEffect} from 'react';
import {queryCodeUrl} from "@/pages/user/login/authcode/service";

const AuthCode = (props) => {
  const {match: {params={}, }, } = props;

  useEffect(async () => {
    const query = await queryCodeUrl(params?.authType?? '');
    if (query?.data?.url) {
      window.location.href=query.data.url;
    }
  }, []);

  return (<></>);
};

export default AuthCode;
