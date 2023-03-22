import React, {useEffect, useState} from 'react';
import {Card, message} from 'antd';
import styles from './style.less';
import style from "@/pages/sys/oauth/index.less";
import {queryIssueVersion, queryLicense} from "@/pages/sys/reg/service";
import {GridContent} from "@ant-design/pro-layout";

const License = () => {
  const [licInfo, setLicInfo] = useState({orgName: '', prodName: '', edition: '', version: ''});
  const [licEnum, setLicEnum] = useState([]);

  useEffect(async () => {
    const res = await queryLicense();
    if (res?.data) {
      setLicInfo(res.data);
    }
  }, []);

  useEffect(async () => {
    const res = await queryIssueVersion();
    if (res?.data) {

      setLicEnum(res.data);
    }
  }, []);

  const editionLabel = (en, e) => {
    const curLabel = en.map(item => {
      if (item.value === e) {
        return item.label;
      }
      return '';
    });
    return curLabel?? '';
  };

  return (
    <GridContent>
      <Card
        className={style.tabsCard}
        bordered={false}
      >
    <div className={styles.main}>
      <div className={styles.desc}>{`产品名称：${licInfo.prodName}`}
      <br/>{`授权组织：${licInfo.orgName}`}<br/>
        {'版      本：'}{editionLabel(licEnum, licInfo.edition)}<br/>
        {`版本号：${licInfo.version}`}<br/>
        {`到期时间：${licInfo.expiryTime}`}
      </div>
      <div className={styles.desc}>
        <a onClick={() => message.info('请手动更新')}>更新产品许可证</a>
      </div>
    </div>
      </Card>
    </GridContent>
  );
};

export default License;
