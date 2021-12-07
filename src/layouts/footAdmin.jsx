import { DefaultFooter } from '@ant-design/pro-layout';
import { GithubOutlined } from '@ant-design/icons';
import React from 'react';

const wldosFooterDom = (
  <DefaultFooter
    copyright={`${new Date().getFullYear()} WLDOS 云管端解决方案 V1.0.0`}
    links={[
      {
        key: 'wldos',
        title: 'WLDOS平台',
        href: 'https://www.wldos.com',
        blankTarget: true,
      },
      {
        key: 'github',
        title: <GithubOutlined />,
        href: 'https://gitee.com/wldos',
        blankTarget: true,
      },
      {
        key: 'Udast机器人',
        title: 'Udast机器人',
        href: 'https://www.ypgpt.com',
        blankTarget: true,
      },
    ]}
  />
);

export default wldosFooterDom;
