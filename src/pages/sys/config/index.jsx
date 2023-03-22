import React, { useState } from 'react';
import {connect, FormattedMessage} from 'umi';
import { PlusOutlined } from '@ant-design/icons';
import { Form, Input, Button, Radio, Select, Cascader, DatePicker, InputNumber, TreeSelect, Switch, Checkbox, Upload, Card, } from 'antd';
import styles from "@/pages/sys/oauth/index.less";
import {GridContent} from "@ant-design/pro-layout";

const { RangePicker } = DatePicker;
const { TextArea } = Input;
const SysOptions = ({submitting, dispatch}) => {
  const [componentDisabled, setComponentDisabled] = useState(true);
  const onFormLayoutChange = ({ disabled }) => {
    setComponentDisabled(disabled);
  };
  return (
    <GridContent>
      <Card
        className={styles.tabsCard}
        bordered={false}
      >
      <Form
        labelCol={{
          span: 4,
        }}
        wrapperCol={{
          span: 14,
        }}
        layout="horizontal"
        onValuesChange={onFormLayoutChange}
        disabled={componentDisabled}
      >
        <Form.Item
          name="wldos.platform.domain"
          label="平台根域名"
           rules={[
             {
               required: true,
               message: '请输入平台根域名，不能为空，最多120个字符！',
               min: 1,
               max: 120,
             },
           ]}
        >
          <Input placeholder="不带www的顶级域名"/>
        </Form.Item>
        <Form.Item
          name="wldos.req.protocol"
          label="平台请求协议"
          rules={[
            {
              required: true,
              message: '请输入平台请求协议！',
            },
          ]}
        >
          <Select placeholder="请设置请求协议，默认https">
            <Select.Option value="http">http</Select.Option>
            <Select.Option value="https">https</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="wldos.system.multi-tenancy.switch" label="多租户模式" valuePropName="checked">
          <Switch checkedChildren="开启" unCheckedChildren="关闭" defaultChecked/>
        </Form.Item>
        <Form.Item name="wldos.system.multi-domain.switch" label="多站点模式" valuePropName="checked">
          <Switch checkedChildren="开启" unCheckedChildren="关闭" defaultChecked/>
        </Form.Item>
        <Form.Item name="wldos.file.store.path" label="文件存储路径">
          <Input placeholder="默认留空对应根目录下store目录" />
        </Form.Item>
        <Form.Item
          name="wldos.platform.adminEmail"
          label="管理员邮箱"
          rules={[
            {
              required: false,
              message: '管理员邮箱，最多120个字符！',
              max: 120,
            },
          ]}
        >
          <Input placeholder="请输入管理员邮箱"/>
        </Form.Item>
        <Form.Item name="wldos.cms.comment.audit" label="评论审核" valuePropName="checked">
          <Switch checkedChildren="开启" unCheckedChildren="关闭" />
        </Form.Item>
        <Form.Item
          name="wldos.cms.defaultTermTypeId"
          label="内容默认分类"
          rules={[
            {
              required: true,
              message: '请选择默认分类！',
            },
          ]}
        >
          <Select placeholder="请选择默认分类">
            <Select.Option value="1">未分类</Select.Option>
            <Select.Option value="2">其他</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="Chekbox" name="disabled" valuePropName="checked">
          <Checkbox>Checkbox</Checkbox>
        </Form.Item>
        <Form.Item label="Radio">
          <Radio.Group>
            <Radio value="apple"> Apple </Radio>
            <Radio value="pear"> Pear </Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item label="Select">
          <Select>
            <Select.Option value="demo">Demo</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="TreeSelect">
          <TreeSelect
            treeData={[
              {
                title: 'Light',
                value: 'light',
                children: [
                  {
                    title: 'Bamboo',
                    value: 'bamboo',
                  },
                ],
              },
            ]}
          />
        </Form.Item>
        <Form.Item label="Cascader">
          <Cascader
            options={[
              {
                value: 'zhejiang',
                label: 'Zhejiang',
                children: [
                  {
                    value: 'hangzhou',
                    label: 'Hangzhou',
                  },
                ],
              },
            ]}
          />
        </Form.Item>
        <Form.Item label="DatePicker">
          <DatePicker />
        </Form.Item>
        <Form.Item label="RangePicker">
          <RangePicker />
        </Form.Item>
        <Form.Item label="InputNumber">
          <InputNumber />
        </Form.Item>
        <Form.Item label="TextArea">
          <TextArea rows={4} />
        </Form.Item>
        <Form.Item label="Switch" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item label="Upload" valuePropName="fileList">
          <Upload action="/upload.do" listType="picture-card">
            <div>
              <PlusOutlined />
              <div
                style={{
                  marginTop: 8,
                }}
              >
                Upload
              </div>
            </div>
          </Upload>
        </Form.Item>
        <Form.Item>
          <Button htmlType="submit" type="primary">
            保存配置
          </Button>
        </Form.Item>
      </Form>
      </Card>
    </GridContent>
  );
};

export default connect(({loading}) => ({
  submitting: loading.effects['options/submitOptions'],
}))(SysOptions);

