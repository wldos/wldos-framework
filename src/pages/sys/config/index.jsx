import {CloseCircleOutlined} from '@ant-design/icons';
import {Button, Card, Col, Form, Input, Popover, Radio, Row, Select, Upload} from 'antd';
import React, {useEffect, useState} from 'react';
import {FooterToolbar, PageContainer} from '@ant-design/pro-layout';
import {connect} from 'umi';
import TableForm from './components/TableForm';
import styles from './style.less';
import {getOrgList, getSysOptions} from "@/pages/sys/config/service";

const SysOptions = ({submitting, dispatch}) => {

  return (
    "暂时由后台配置文件托管"
  );
};

export default connect(({loading}) => ({
  submitting: loading.effects['options/submitOptions'],
}))(SysOptions);
