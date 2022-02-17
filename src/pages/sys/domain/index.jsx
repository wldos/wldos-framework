import {PlusOutlined, QuestionCircleOutlined} from '@ant-design/icons';
import {Button, Divider, Drawer, Form, Input, message, Popconfirm, Space} from 'antd';
import React, {useEffect, useRef, useState} from 'react';
import {FooterToolbar, PageContainer} from '@ant-design/pro-layout';
import ProTable from '@ant-design/pro-table';
import ProDescriptions from '@ant-design/pro-descriptions';
import CreateForm from './components/CreateForm';
import UpdateForm from './components/UpdateForm';
import {
  addEntity,
  queryPage,
  removeEntity,
  removeEntities,
  updateEntity,
  addDomainApp,
  getPlatDomain, addDomainRes,
} from './service';
import AddAppForm from "@/pages/sys/domain/components/AddAppForm";
import AddResForm from "@/pages/sys/domain/components/AddResForm";
import {getComList} from "@/pages/sys/com/service";

/**
 * 添加节点
 * @param fields
 */
const handleAdd = async (fields) => {
  const hide = message.loading('正在添加');

  try {
    await addEntity({...fields});
    hide();
    message.success('添加成功');
    return true;
  } catch (error) {
    hide();
    message.error('添加失败请重试！');
    return false;
  }
};

/**
 * 更新节点
 * @param fields
 */
const handleUpdate = async (fields) => {
  const hide = message.loading('正在配置');

  try {
    await updateEntity({
      siteName: fields.siteName,
      siteDomain: fields.siteDomain,
      secondDomain: fields.secondDomain,
      siteUrl:fields.siteUrl,
      siteTitle: fields.siteTitle,
      siteKeyword: fields.siteKeyword,
      siteDescription: fields.siteDescription,
      comId: fields.comId,
      isValid: fields.isValid,
      displayOrder: fields.displayOrder,
      cnameDomain: fields.cnameDomain,
      id: fields.id,
    });
    hide();
    message.success('配置成功');
    return true;
  } catch (error) {
    hide();
    message.error('配置失败请重试！');
    return false;
  }
};

/**
 *  批量删除
 * @param selectedRows
 */
const handleRemove = async (selectedRows) => {
  const hide = message.loading('正在删除');
  if (!selectedRows) return true;
  try {
    await removeEntities({
      ids: selectedRows.map((row) => row.id),
    });
    hide();
    message.success('删除成功，即将刷新');
    return true;
  } catch (error) {
    hide();
    message.error('删除失败，请重试');
    return false;
  }
};

/**
 * 删除节点
 *
 * @param fields
 * @returns {Promise<boolean>}
 */
const handleRemoveOne = async (fields) => {
  if (!fields) return true;

  if (fields.children) {
    message.info("存在子节点，请先删除子节点");
    return true;
  }
  const hide = message.loading('正在删除');
  try {
    await removeEntity({
      id: fields.id,
    });
    hide();
    message.success('删除成功，即将刷新');
    return true;
  } catch (error) {
    hide();
    message.error('删除失败，请重试');
    return false;
  }
};

/**
 * 添加应用
 * @param value
 * @returns {Promise<boolean>}
 */
const addApp = async (value={ids: [], domainId: '', comId: ''}) => {
  if (!!value && value.ids?.length === 0) {
    message.info('请选择要添加的应用！');
    return false;
  }

  const hide = message.loading('正在添加');

  try {
    const res = await addDomainApp(value);
    hide();
    if (res?.data !== '')
      message.warn(res.data);
    else
      message.success('添加成功');
    return true;
  } catch (error) {
    hide();
    message.error('添加失败请重试！');
    return false;
  }
};

/**
 * 添加资源
 * @param value
 * @returns {Promise<boolean>}
 */
const addRes = async (value={ids: [], domainId: ''}) => {
  if (!!value && value.ids?.length === 0) {
    message.info('请选择要添加的资源！');
    return false;
  }

  const hide = message.loading('正在添加');

  try {
    const res = await addDomainRes(value);
    hide();
    if (res?.data !== '')
      message.warn(res.data);
    else
      message.success('添加成功');
    return true;
  } catch (error) {
    hide();
    message.error('添加失败请重试！');
    return false;
  }
};

const DomainList = () => {
  const [createModalVisible, handleModalVisible] = useState(false);
  const [updateModalVisible, handleUpdateModalVisible] = useState(false);
  const [stepFormValues, setStepFormValues] = useState({});
  const actionRef = useRef();
  const [row, setRow] = useState();
  const [selectedRowsState, setSelectedRows] = useState([]);
  const [comList, setComList] = useState({});
  const [addAppModalVisible, handleAddAppModalVisible] = useState(false);
  const [addAppValues, setAddAppValues] = useState({});
  const [addResModalVisible, handleAddResModalVisible] = useState(false);
  const [addResValues, setAddResValues] = useState({});
  const [platDomain, setPlatDomain] = useState('');

  useEffect(async () => {
    const comData = await getComList();

    const data = {};
    const arr = comData?.data?? [];
    for (let i = 0, len = arr.length; i < len; i += 1) {
      const item = arr[i];
      data[item.id] = {
        text: item.comName,
      }
    }
    setComList(data);

    const domain = await getPlatDomain();
    if (domain && domain.data) {
      setPlatDomain(domain.data.platDomain);
    }
  }, []);

  const columns = [
    {
      title: '序号',
      dataIndex: 'displayOrder',
      hideInSearch: true,
      sorter: true,
    },
    {
      title: '名称',
      dataIndex: 'siteName',
      tip: '在平台基础上配置的独立域',
      formItemProps: {
        rules: [
          {
            required: true,
            message: '网站名称为必填项',
          },
          {
            max: 50,
            type: 'string',
            message: '最多50个字',
          },
        ],
      },
      render: (dom, entity) => {
        return <a onClick={() => setRow(entity)}>{dom}</a>;
      },
    },
    {
      title: '域名',
      dataIndex: 'siteDomain',
      formItemProps: {
        rules: [
          {
            required: true,
            message: '域名为必填项',
          },
          {
            max: 50,
            type: 'string',
            message: '最多50位',
          },
        ],
      },
    },
    {
      title: 'logo',
      dataIndex: 'siteLogo',
      valueType: 'image',
      width: 80,
      render: (dom,) => (
        <Space>
          <span>{dom}</span>
        </Space>
      ),
    },
    {
      title: '个性域名',
      dataIndex: 'secondDomain',
      tip: `个性域名.${platDomain}`,
      renderFormItem: () => (
        <Input.Group compact>
            <span>
            <Form.Item
              noStyle
              name="secondDomain"
              rules={[
                {
                  required: true,
                  message: '个性域名为必填项',
                },
                {
                  max: 10,
                  type: 'string',
                  message: '最多10位',
                },
                {
                  type: 'string',
                  pattern: '^[a-z]+$',
                  message: '只能是小写字母'
                }
              ]}
            >
              <Input
                style={{
                  width: 'calc(100% - 100px)',
                }}
                placeholder="请输入个性域名，不能为空！"
              />
            </Form.Item>
            .{platDomain}</span>
        </Input.Group>
      ),
      formItemProps: {
        rules: [
          {
            required: true,
            message: '个性域名为必填项',
          },
          {
            max: 10,
            type: 'string',
            message: '最多10位',
          },
          {
            type: 'string',
            pattern: '^[a-z]+$',
            message: '只能是小写字母'
          }
        ],
      },
      render: (_, record) => (<span>{record.secondDomain}</span>),
    },
    {
      title: '网址',
      dataIndex: 'siteUrl',
      formItemProps: {
        rules: [
          {
            required: true,
            message: '主页地址为必填项',
          },
          {
            max: 200,
            type: 'string',
            message: '最多200位',
          },
        ],
      },
    },
    {
      title: '网站标题',
      dataIndex: 'siteTitle',
      formItemProps: {
        rules: [
          {
            required: true,
            message: '网站标题为必填项',
          },
          {
            max: 50,
            type: 'string',
            message: '最多50个字',
          },
        ],
      },
      width: '10%'
    },
    {
      title: '关键词',
      dataIndex: 'siteKeyword',
      formItemProps: {
        rules: [
          {
            required: true,
            message: '关键词为必填项',
          },
          {
            max: 125,
            type: 'string',
            message: '最多125个字',
          },
        ],
      },
      width: '10%'
    },
    {
      title: '描述',
      dataIndex: 'siteDescription',
      formItemProps: {
        rules: [
          {
            required: true,
            message: '描述为必填项',
          },
          {
            max: 125,
            type: 'string',
            message: '最多125个字',
          },
        ],
      },
      width: '12%'
    },
    {
      title: '公司',
      dataIndex: 'comId',
      filters: true,
      onFilter: false,
      hideInForm: true,
      valueEnum: comList,
    },
    {
      title: '状态',
      dataIndex: 'isValid',
      hideInForm: true,
      filters: true,
      onFilter: false,
      valueEnum: {
        '0': {
          text: '无效',
          status: 'invalid',
        },
        '1': {
          text: '有效',
          status: 'valid',
        },
      },
    },
    {
      title: '别名',
      dataIndex: 'cnameDomain',
      formItemProps: {
        rules: [
          {
            required: true,
            message: '别名域名为必填项',
          },
          {
            max: 50,
            type: 'string',
            message: '最多50个字符',
          },
        ],
      },
    },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      render: (_, record) => (
        <>
          <a
            onClick={() => {
              handleUpdateModalVisible(true);
              setStepFormValues(record);
            }}
          >
            配置
          </a>
          <Divider type="vertical"/>
          <a
            onClick={() => {
              setAddAppValues(record);
              handleAddAppModalVisible(true);
            }}
          >
            应用
          </a>
          <Divider type="vertical"/>
          <a
            onClick={() => {
              setAddResValues(record);
              handleAddResModalVisible(true);
            }}
          >
            资源
          </a>
          <Divider type="vertical"/>
          <Popconfirm title="您确定要删除？" icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
                      onConfirm={async () => {
                        await handleRemoveOne(record);
                        actionRef.current?.reloadAndRest?.();
                      }}
          >
            <a>删除</a>
          </Popconfirm>
        </>
      ),
      width: 250
    },
  ];
  return (
    <PageContainer>
      <ProTable
        headerTitle="域名清单"
        actionRef={actionRef}
        rowKey="id"
        size={"small"}
        search={{
          labelWidth: 120,
        }}
        toolBarRender={() => [
          <Button key={0} type="primary" onClick={() => handleModalVisible(true)}>
            <PlusOutlined/> 新建
          </Button>,
        ]}
        request={async (params, sorter, filter) => {
          const res = await queryPage({
            ...params,
            sorter: {...sorter, 'displayOrder': 'ascend',},
            filter
          });

          return Promise.resolve({
            total: res.data.total || 0,
            data: res.data.rows || [],
            success: true,
          });
        }
        }
        columns={columns}
        rowSelection={{
          onChange: (_, selectedRows) => setSelectedRows(selectedRows),
        }}
      />
      {selectedRowsState?.length > 0 && (
        <FooterToolbar
          extra={
            <div>
              已选择{' '}
              <a
                style={{
                  fontWeight: 600,
                }}
              >
                {selectedRowsState.length}
              </a>{' '}
              项&nbsp;&nbsp;
            </div>
          }
        >
          <Popconfirm title="您确定要删除？" icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
                      onConfirm={async () => {
                        await handleRemove(selectedRowsState);
                        setSelectedRows([]);
                        actionRef.current?.reloadAndRest?.();
                      }}>
            <Button>
              批量删除
            </Button>
          </Popconfirm>
          <Button type="primary">批量导出</Button>
        </FooterToolbar>
      )}
      <CreateForm onCancel={() => handleModalVisible(false)}
                  modalVisible={createModalVisible}>
        <ProTable
          onSubmit={async (value) => {
            const success = await handleAdd({...value});

            if (success) {
              handleModalVisible(false);

              if (actionRef.current) {
                actionRef.current.reload();
              }
            }
          }}
          rowKey="id"
          type="form"
          columns={columns}
        />
      </CreateForm>
      {stepFormValues && Object.keys(stepFormValues).length ? (
        <UpdateForm
          onSubmit={async (value) => {
            const success = await handleUpdate(value);

            if (success) {
              handleUpdateModalVisible(false);
              setStepFormValues({});

              if (actionRef.current) {
                actionRef.current.reload();
              }
            }
          }}
          onCancel={() => {
            handleUpdateModalVisible(false);
            setStepFormValues({});
          }}
          updateModalVisible={updateModalVisible}
          values={stepFormValues}
          platDomain={platDomain}
        />
      ) : null}
      {addAppValues && Object.keys(addAppValues).length ?
        <AddAppForm
          onCancel={() => {
            handleAddAppModalVisible(false);
            setAddAppValues({});
          }}
          addAppModalVisible={addAppModalVisible}
          values={addAppValues}
          addApp={addApp}
        /> : null}
      {addResValues && Object.keys(addResValues).length ?
        <AddResForm
          onCancel={() => {
            handleAddResModalVisible(false);
            setAddResValues({});
          }}
          addResModalVisible={addResModalVisible}
          values={addResValues}
          addRes={addRes}
        /> : null}

      <Drawer
        width={600}
        visible={!!row}
        onClose={() => {
          setRow(undefined);
        }}
        closable={false}
      >
        {row?.siteName && (
          <ProDescriptions
            column={2}
            title={row?.siteName}
            request={async () => ({
              data: row || {},
            })}
            params={{
              id: row?.siteName,
            }}
            columns={columns}
          />
        )}
      </Drawer>
    </PageContainer>
  );
};

export default DomainList;