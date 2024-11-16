import React, {useState} from 'react';
import {Button, Form, Input, Modal, Select, TreeSelect} from 'antd';

const FormItem = Form.Item;
const {TextArea} = Input;
const {Option} = Select;

const formLayout = {
  labelCol: {
    span: 7,
  },
  wrapperCol: {
    span: 13,
  },
};

const CreateForm = (props) => {
  const [form] = Form.useForm();
  const {
    onSubmit: handleAdd,
    onCancel: handleModalVisible,
    modalVisible,
    apps,
    menus,
    resTypeOptions,
    parentId
  } = props;

  const [termValue, setTermValue] = useState(undefined);

  const typeProps = {
    showSearch: true,
    treeData: menus?? [],
    value: termValue,
    onChange: setTermValue,
    treeDefaultExpandAll: true,
    treeLine: true,
    placeholder: '请选择',
    treeNodeFilterProp: 'title',
    dropdownStyle: { maxHeight: 400, overflow: 'auto'},
  };

  const handleNext = async () => {
    const fieldsValue = await form.validateFields();
    handleAdd(fieldsValue);
  };

  const renderContent = () => {
    return (
      <>
        <FormItem
          name="resourceName"
          label="资源名称"
          rules={[
            {
              required: true,
              message: '请输入名称，不能为空，最多25个字！',
              max: 25,
            },
          ]}
        >
          <Input placeholder="请输入，不能为空，最多25个字！"/>
        </FormItem>
        <FormItem
          name="resourceCode"
          label="资源编码"
          rules={[
            {
              required: true,
              message: '最多50个字母！',
              max: 50,
            },
          ]}
        >
          <Input placeholder="请输入英文编码，最多50个"/>
        </FormItem>
        <FormItem
          name="resourcePath"
          label="资源路径"
          rules={[
            {
              required: true,
              message: '最多250个字母！',
              max: 250,
            },
          ]}
        >
          <Input placeholder="请输入英文或符号字符，最多250个"/>
        </FormItem>
        <FormItem
          name="icon"
          label="icon名称"
        >
          <Input placeholder="请输入icon front中的名称"/>
        </FormItem>
        <FormItem name="resourceType" label="资源类型"
                  rules={[
                    {
                      required: true,
                      message: '请设置资源类型'
                    },
                  ]}
        >
          <Select
            style={{
              width: '100%',
            }}
            filterOption={(input, option) =>
              option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
            }

            options={resTypeOptions}
          >
          </Select>
        </FormItem>
        <FormItem name="requestMethod" label="请求方法">
          <Select
            style={{
              width: '100%',
            }}
          >
            <Option value="GET">GET</Option>
            <Option value="POST">POST</Option>
            <Option value="PUT">PUT</Option>
            <Option value="DELETE">DELETE</Option>
          </Select>
        </FormItem>
        <FormItem name="target" label="打开方式">
          <Select
            style={{
              width: '100%',
            }}
          >
            <Option value="_self">self</Option>
            <Option value="_blank">blank</Option>
            <Option value="_parent">parent</Option>
            <Option value="_top">top</Option>
          </Select>
        </FormItem>
        <FormItem name="parentId" label="上级菜单"
                  rules={[
                    {
                      required: false,
                      message: '请设置上级菜单'
                    },
                  ]}
        >
          <TreeSelect {...typeProps} />
        </FormItem>
        <FormItem name="appId" label="归属应用">
          <Select
            style={{
              width: '100%',
            }}
            filterOption={(input, option) =>
              option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
            }

            options={apps}
          >
          </Select>
        </FormItem>
        <FormItem
          name="remark"
          label="资源描述"
          rules={[
            {
              required: false,
              message: '最多50个字！',
              max: 50,
            },
          ]}
        >
          <TextArea rows={4} placeholder="请输入描述，最多50个字"/>
        </FormItem>
      </>
    );
  };

  const renderFooter = () =>
    (
      <>
        <Button onClick={() => handleModalVisible()}>取消</Button>
        <Button type="primary" onClick={() => handleNext()}>提交</Button>
      </>
    );

  return (
    <Modal
      width={640}
      bodyStyle={{
        padding: '32px 40px 48px',
        height: '500px',
        overflowX: 'hidden',
        overflowY: 'auto'
      }}
      destroyOnClose
      title="新建资源"
      visible={modalVisible}
      footer={renderFooter()}
      onCancel={() => handleModalVisible()}
    >
      <Form
        {...formLayout}
        form={form}
        initialValues={{
          resourceType: 'menu',
          requestMethod: 'GET',
          target: '_self',
          parentId,
        }}
      >
        {renderContent()}
      </Form>
    </Modal>
  );
};

export default CreateForm;

