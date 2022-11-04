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

const SimpleForm = (props) => {
  const [form] = Form.useForm();
  const {
    onSubmit: handleSimpleAdd,
    onCancel: handleModalVisible,
    modalVisible,
    apps,
    templates,
    contTypes,
    categories,
    menus,
    parentId
  } = props;

  const [termValue, setTermValue] = useState(undefined);

  const handleNext = async () => {
    const fieldsValue = await form.validateFields();
    handleSimpleAdd(fieldsValue);
  };

  const typeProps = {
    showSearch: true,
    treeData: categories?? [],
    value: termValue,
    onChange: setTermValue,
    treeDefaultExpandAll: true,
    treeLine: true,
    placeholder: '请选择',
    treeNodeFilterProp: 'title',
    dropdownStyle: { maxHeight: 400, overflow: 'auto'},
  };

  const [menuId, setMenuId] = useState(undefined);
  const menuProps = {
    showSearch: true,
    treeData: menus?? [],
    value: menuId,
    onChange: setMenuId,
    treeDefaultExpandAll: true,
    treeLine: true,
    placeholder: '请选择',
    treeNodeFilterProp: 'title',
    dropdownStyle: { maxHeight: 400, overflow: 'auto'},
  };

  const renderContent = () => {
    return (
      <>
        <FormItem name="resName" label="资源名称">
          <Input placeholder="请输入，不能为空，最多25个字！"/>
        </FormItem>
        <FormItem name="tempType" label="模板"
                  rules={[
                    {
                      required: true,
                      message: '请设置模板'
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

            options={templates}
          >
          </Select>
        </FormItem>
        <FormItem name="contType" label="行业门类"
                  rules={[
                    {
                      required: true,
                      message: '请设置行业门类'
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

            options={contTypes}
          >
          </Select>
        </FormItem>
        <FormItem name="termTypeId" label="分类目录"
                  rules={[
                    {
                      required: false,
                      message: '请设置分类目录'
                    },
                  ]}
        >
          <TreeSelect {...typeProps} />
        </FormItem>
        <FormItem
          name="icon"
          label="icon名称"
        >
          <Input placeholder="请输入icon front中的名称"/>
        </FormItem>
        <FormItem name="reqMethod" label="请求方法">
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
          <TreeSelect {...menuProps} />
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
      title="新增菜单"
      visible={modalVisible}
      footer={renderFooter()}
      onCancel={() => handleModalVisible()}
    >
      <Form
        {...formLayout}
        form={form}
        initialValues={{
          reqMethod: 'GET',
          target: '_self',
          parentId,
        }}
      >
        {renderContent()}
      </Form>
    </Modal>
  );
};

export default SimpleForm;
