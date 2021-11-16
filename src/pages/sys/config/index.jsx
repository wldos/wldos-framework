import {CloseCircleOutlined} from '@ant-design/icons';
import {Button, Card, Col, Form, Input, Popover, Radio, Row, Select, Upload} from 'antd';
import React, {useEffect, useState} from 'react';
import {FooterToolbar, PageContainer} from '@ant-design/pro-layout';
import {connect} from 'umi';
import TableForm from './components/TableForm';
import styles from './style.less';
import {getOrgList, getSysOptions} from "@/pages/sys/config/service";

const RadioGroup = Radio.Group;
const fieldLabels = {
  'wldos.site.name': '站点名称',
  'gateway.proxy.target': '站点地址',
  'wldos.admin.email': '管理邮箱',
  'default_group': '新用户默认组',
  dateRange: '生效日期',
  type: '仓库类型',
  name2: '任务名',
  url2: '任务描述',
  owner2: '执行人',
  approver2: '责任人',
  dateRange2: '生效日期',
  type2: '任务类型',
};
const tableData = [
  {
    key: '1',
    workId: '00001',
    name: 'John Brown',
    department: 'New York No. 1 Lake Park',
  },
  {
    key: '2',
    workId: '00002',
    name: 'Jim Green',
    department: 'London No. 1 Lake Park',
  },
  {
    key: '3',
    workId: '00003',
    name: 'Joe Black',
    department: 'Sidney No. 1 Lake Park',
  },
];

const SysOptions = ({submitting, dispatch}) => {
  const [form] = Form.useForm();
  const [error, setError] = useState([]);
  const [orgs, setOrgs] = useState({});
  const [options, setOptions] = useState({});

  useEffect(async () => {

    const orgData = await getOrgList();

    const temp = [{label: '平台', value: '0'}];
    const arr = orgData?.data?? [];
    for (let i = 0, len = arr.length; i < len; i += 1) {
      const item = arr[i];
      temp.push({label: item.comName, value: item.id});
    }
    setOrgs(temp);
  }, []);

  useEffect(async () => {
    const res = await getSysOptions();

    if (res?.data) {
      setOptions(res.data);
    }
  }, []);

  const getErrorInfo = (errors) => {
    const errorCount = errors.filter((item) => item.errors.length > 0).length;

    if (!errors || errorCount === 0) {
      return null;
    }

    const scrollToField = (fieldKey) => {
      const labelNode = document.querySelector(`label[for="${fieldKey}"]`);

      if (labelNode) {
        labelNode.scrollIntoView(true);
      }
    };

    const errorList = [];
    for (let i = 0, len = errors.length; i < len; i += 1) {
      const err = errors[i];
      if (!err || err.errors.length === 0) {
        return null;
      }

      const key = err.name[0];
      errorList.push((
        <li key={key} className={styles.errorListItem} onClick={() => scrollToField(key)}>
          <CloseCircleOutlined className={styles.errorIcon}/>
          <div className={styles.errorMessage}>{err.errors[0]}</div>
          <div className={styles.errorField}>{fieldLabels[key]}</div>
        </li>
      ));
    }

    return (
      <span className={styles.errorIcon}>
        <Popover
          title="表单校验信息"
          content={errorList}
          overlayClassName={styles.errorPopover}
          trigger="click"
          getPopupContainer={(trigger) => {
            if (trigger && trigger.parentNode) {
              return trigger.parentNode;
            }

            return trigger;
          }}
        >
          <CloseCircleOutlined/>
        </Popover>
        {errorCount}
      </span>
    );
  };

  const onFinish = (values) => {
    setError([]);
    dispatch({
      type: 'options/submitOptions',
      payload: values,
    });
  };

  const onFinishFailed = (errorInfo) => {
    setError(errorInfo.errorFields);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      hideRequiredMark
      initialValues={{
        members: tableData,
        siteName: options.siteName,
        siteUrl: options.siteUrl,
        siteEmail: options.siteEmail,
      }}
      onFinish={onFinish}
      // onFinishFailed={onFinishFailed}
    >
      <PageContainer content="系统参数配置可以定制您的系统属性，改变系统行为">
        <Card title="站点参数" className={styles.card} bordered={false}>
          <Row gutter={16}>
            <Col lg={6} md={12} sm={24}>
              <Form.Item
                label="站点名称"
                name="siteName"
                rules={[
                  {
                    required: true,
                    message: '请输入站点名称',
                  },
                ]}
              >
                <Input placeholder="请输入站点名称"/>
              </Form.Item>
            </Col>
            <Col
              xl={{ span: 6, offset: 2, }}
              lg={{
                span: 8,
              }}
              md={{
                span: 12,
              }}
              sm={24}
            >
              <Form.Item
                label="站点地址"
                name="siteUrl"
                rules={[
                  {
                    required: true,
                    message: '请输入站点url',
                  },
                ]}
              >
                <Input
                  style={{
                    width: '100%',
                  }}
                  placeholder="请输入站点url"
                />
              </Form.Item>
            </Col>
            <Col
              xl={{
                span: 8,
                offset: 2,
              }}
              lg={{
                span: 10,
              }}
              md={{
                span: 24,
              }}
              sm={24}
            >
              <Form.Item
                label="管理邮箱"
                name="siteEmail"
                rules={[
                  {
                    required: true,
                    message: '请输入管理邮箱',
                  },
                ]}
              >
                <Input placeholder="请输入管理邮箱"/>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col lg={6} md={12} sm={24}>
              <Form.Item
                label="新用户默认组"
                name="default_group"
                rules={[
                  {
                    required: true,
                    message: '请选择默认组',
                  },
                ]}
              >
                <Select placeholder="请选择默认组"
                        filterOption={(input, option) =>
                          option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                        }
                        options={orgs}
                >
                </Select>
              </Form.Item>
            </Col>
            <Col
              xl={{
                span: 6,
                offset: 2,
              }}
              lg={{
                span: 8,
              }}
              md={{
                span: 12,
              }}
              sm={24}
            >
              <Form.Item
                label={fieldLabels["wldos.system.multi-tenancy.switch"]}
                name="wldos.system.multi-tenancy.switch"
                rules={[
                  {
                    required: true,
                    message: '请设置租户模式',
                  },
                ]}
              >
                <RadioGroup>
                  <Radio value="true">多租户</Radio>
                  <Radio value="false">单租户</Radio>
                </RadioGroup>
              </Form.Item>
            </Col>
            <Col xl={{
              span: 8,
              offset: 2,
            }}
                 lg={{
                   span: 10,
                 }}
                 md={{
                   span: 24,
                 }}
                 sm={24}
            >
              <Form.Item
                label="用户默认头像"
                name="avatar"
                rules={[
                  {
                    required: true,
                    message: '请设置默认头像',
                  },
                ]}
              >
                <Upload></Upload>
              </Form.Item>
            </Col>
          </Row>
        </Card>
        <Card title="文件存储" className={styles.card} bordered={false}>
          <Row gutter={16}>
            <Col lg={6} md={12} sm={24}>
              <Form.Item
                label="文件上传url"
                name="wldos.file.store.url"
                rules={[
                  {
                    required: true,
                    message: '请输入',
                  },
                ]}
              >
                <Input placeholder="请输入"/>
              </Form.Item>
            </Col>
            <Col
              xl={{
                span: 6,
                offset: 2,
              }}
              lg={{
                span: 8,
              }}
              md={{
                span: 12,
              }}
              sm={24}
            >
              <Form.Item
                label="文件上传根路径"
                name="wldos.file.store.path"
                rules={[
                  {
                    required: true,
                    message: '请设置文件上传根路径',
                  },
                ]}
              >
                <Input placeholder="文件上传根路径"/>
              </Form.Item>
            </Col>
            <Col
              xl={{
                span: 8,
                offset: 2,
              }}
              lg={{
                span: 10,
              }}
              md={{
                span: 24,
              }}
              sm={24}
            >
              <Form.Item
                label="上传文件大小"
                name="spring.servlet.multipart.max-file-size"
                rules={[
                  {
                    required: true,
                    message: '请设置上传文件大小',
                  },
                ]}
              >
                <Input/>
              </Form.Item>
            </Col>
          </Row>
        </Card>
        <Card title="侧边栏" bordered={false}>
          <Form.Item name="members">
            <TableForm/>
          </Form.Item>
        </Card>
      </PageContainer>
      <FooterToolbar>
        {getErrorInfo(error)}
        <Button type="primary" onClick={() => form?.submit()} loading={submitting}>
          提交
        </Button>
      </FooterToolbar>
    </Form>
  );
};

export default connect(({loading}) => ({
  submitting: loading.effects['options/submitOptions'],
}))(SysOptions);
