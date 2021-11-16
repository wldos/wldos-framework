import {Avatar, Button, Divider, Drawer, message, Popconfirm} from 'antd';
import React, {useEffect, useRef, useState} from 'react';
import {FooterToolbar, PageContainer} from '@ant-design/pro-layout';
import ProTable from '@ant-design/pro-table';
import ProDescriptions from '@ant-design/pro-descriptions';
import {queryPage} from './service';
import {Link} from "umi";
import {getContentList} from "@/pages/sys/category/service";
import {publishEntity, offlineEntity, removeEntity, removeEntities} from "@/pages/sys/article/service";
import {QuestionCircleOutlined} from "@ant-design/icons";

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
 *  发布
 */
const handlePublish = async (fields) => {
  const hide = message.loading('正在发布');
  if (!fields) return true;

  try {
    await publishEntity({
      id: fields.id,
    });
    hide();
    message.success('发布成功，即将刷新');
    return true;
  } catch (error) {
    hide();
    message.error('发布失败，请重试');
    return false;
  }
};
/**
 *  下线
 */
const doOffline = async (fields) => {
  const hide = message.loading('正在下线');
  if (!fields) return true;

  try {
    await offlineEntity({
      id: fields.id,
    });
    hide();
    message.success('下线成功，即将刷新');
    return true;
  } catch (error) {
    hide();
    message.error('下线失败，请重试');
    return false;
  }
};
/**
 *  删除节点
 */
const handleDelete = async (fields) => {
  if (!fields) return true;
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

const BookList = () => {
  const actionRef = useRef();
  const [row, setRow] = useState();
  const [selectedRowsState, setSelectedRows] = useState([]);
  const [contTypes, setContTypes] = useState({});

  useEffect(async () => {
    const res = await getContentList();
    const resData = res?.data?? [];
    const data = {};
    for (let i = 0, len = resData.length; i < len; i += 1) {
      const {contentName, contentCode} = resData[i];
      data[contentCode] = {
        text: contentName,
      }
    }
    setContTypes(data);
  }, []);

  const enumTerms = (tags = [], contentType = '') => {
    const temp = [];
    for (let i = 0, len = tags.length; i < len; i += 1) {
      const tag = tags[i];
      if (tag)
        temp.push((<Link key={`${tag.id}-art-tag-${i}`} to={`/archives/${contentType}/tag/${tag.slug}`}>{`${tag.name} `}</Link>));
    }
    return temp;
  };

  const columns = [
    {
      title: '标题',
      dataIndex: 'postTitle',
      render: (dom, entity) => {
        return <a onClick={() => setRow(entity)}>{dom}</a>;
      },
    },
    {
      title: '作者',
      hideInSearch: true,
      render: (_, {member, contentType, createBy}) => {
        return member && (<>
          <Avatar
          src={member.avatar}
          tips={member.nickname}
          />
          <Link to={`/archives/${contentType}/author/${createBy}`}>{member.nickname?.length > 2 ? `${member.nickname.substring(0, 2)}...` : `${member.nickname}`}</Link>
          </>);
      },
    },
    {
      title: '内容类型',
      dataIndex: 'contentType',
      hideInForm: true,
      filters: true,
      onFilter: false,
      valueEnum: contTypes,
    },
    {
      title: '分类',
      hideInSearch: true,
      render: (_, {terms, contentType}) => {
        return (<span>{terms && enumTerms(terms, contentType)}</span>);
      },
    },
    {
      title: '标签',
      hideInSearch: true,
      render: (_, {tags, contentType}) => {
        return (<span>{tags && enumTerms(tags, contentType)}</span>);
      },
    },
    {
      title: '日期',
      dataIndex: 'updateTime',
      sorter: true,
      valueType: 'dateTime',
    },
    {
      title: '评论数',
      dataIndex: 'commentCount',
      hideInSearch: true,
      render: (dom, entity) => {
        return <a onClick={() => setRow(entity)}>{dom}</a>;
      },
    },
    {
      title: '关注数',
      dataIndex: 'starCount',
      hideInSearch: true,
      sorter: true,
      render: (dom, entity) => {
        return <a onClick={() => setRow(entity)}>{dom}</a>;
      },
    },
    {
      title: '点赞数',
      dataIndex: 'likeCount',
      hideInSearch: true,
      sorter: true,
      render: (dom, entity) => {
        return <a onClick={() => setRow(entity)}>{dom}</a>;
      },
    },
    {
      title: '浏览数',
      dataIndex: 'views',
      sorter: true,
      hideInSearch: true,
    },
    {
      title: '状态',
      dataIndex: 'postStatus',
      hideInForm: true,
      filters: true,
      onFilter: false,
      valueEnum: {
        'publish': {
          text: '发表',
          status: 'publish',
        },
        'offline': {
          text: '下线',
          status: 'offline',
        },
        'in_review': {
          text: '审核',
          status: 'in_review',
        },
        'draft': {
          text: '草稿',
          status: 'draft',
        },
        'auto-draft': {
          text: '自动草稿',
          status: 'auto-draft',
        },
        'inherit': {
          text: '继承',
          status: 'inherit',
        },
        'trash': {
          text: '回收站',
          status: 'trash',
        },
      },
    },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      render: (_, record) => (
        <>
          {record.postStatus === 'publish' &&
          <Popconfirm title="您确定要下线？" icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
                      onConfirm={async () => {
                        await doOffline(record);
                        actionRef.current?.reloadAndRest?.();
                      }}>
            <a>下线</a>
          </Popconfirm>}
          {record.postStatus !== 'publish' &&
          <Popconfirm title="您确定要发布？" icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
                      onConfirm={async () => {
                        await handlePublish(record);
                        actionRef.current?.reloadAndRest?.();
                      }}>
            <a>发布</a>
          </Popconfirm>}
          <Divider type="vertical"/>
          <Popconfirm title="您确定要删除？" icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
                      onConfirm={async () => {
                        await handleDelete(record);
                        actionRef.current?.reloadAndRest?.();
                      }}>
            <a>删除</a>
          </Popconfirm>
        </>
      ),
    },
  ];
  return (
    <PageContainer>
      <ProTable
        headerTitle="合集列表"
        actionRef={actionRef}
        rowKey="id"
        search={{
          labelWidth: 120,
        }}
        request={async (params, sorter, filter) => {
          const res = await queryPage({...params,
            sorter,
            filter});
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
              项
            </div>
          }
        >
          <Popconfirm title="您确定要删除这些内容？" icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
                      onConfirm={async () => {
                        await handleRemove(selectedRowsState);
                        actionRef.current?.reloadAndRest?.();
                      }}>
            <Button>删除</Button>
          </Popconfirm>
          <Button type="primary">导出</Button>
          <Button type="primary">导出</Button>
        </FooterToolbar>
      )}

      <Drawer
        width={600}
        visible={!!row}
        onClose={() => {
          setRow(undefined);
        }}
        closable={false}
      >
        {row?.postTitle && (
          <ProDescriptions
            column={2}
            title={row?.postTitle}
            request={async () => ({
              data: row || {},
            })}
            params={{
              id: row?.postTitle,
            }}
            columns={columns}
          />
        )}
      </Drawer>
    </PageContainer>
  );
};

export default BookList;
