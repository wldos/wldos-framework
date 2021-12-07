import { Card, Col, List, Row, Typography} from 'antd';
import React, {useEffect, useState} from 'react';
import {GridContent, PageContainer} from '@ant-design/pro-layout';
import {Link, connect} from 'umi';
import styles from './style.less';
import moment from "moment";
import {queryProduct} from "@/pages/book/detail/service";
import {genAvatars, genTdkCrumbs} from "@/utils/utils";
import {queryBookList, queryListSideCar} from "@/pages/home/service";
import AvatarList from "@/components/AvatarList";
import Chapters from "@/components/ArchiveList/Chapters";
import {starObject} from "@/components/ArchiveList/Chapters/service";

const {Paragraph} = Typography;
/**
 * 作品集篇章列表模板
 *
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
const count = 16;
const Read = (props) => {
  const {
    dispatch,
    match,
  } = props;
  const { params = {} } = match;
  const path = `/book/${params.contentType}/${params.bookId}.html`;

  const [cur, setCur] = useState(1);
  const [listSide, setList] = useState(undefined);
  const [data, setData] = useState({list: [], total: 0, pageSize: count, current: 1,});
  const [loading, setLoading] = useState(false);

  useEffect(async () => {
    const res = await queryListSideCar({
      pageName: 'product',
      contentType: params.contentType,
    });

    if (res?.data) {
      setList(res.data.rows);
    }
  }, []);

  useEffect(async () => {
    setLoading(true);
    const res = await queryBookList({
      pageSize: data.pageSize,
      current: 1,
      postType: 'chapter',
      sorter: {"createTime":"descend"},
      path
    });

    if (res && res.data) {
      const {rows = [], total = 0, current = 1, pageSize = count} = res.data;
      setData({list: rows, total, current, pageSize,});
      setCur(cur+1);
    }
    setLoading(false);
  }, []);

  const fetchMore = async (num) => {
    setLoading(true);
    const totalPageNum = Math.floor( ( parseInt(data.total, 10) - 1 ) / parseInt(data.pageSize, 10) ) + 1;
    if (num > totalPageNum) {
      setLoading(false);
      return;
    }
    const res = await queryBookList({
      pageSize: data.pageSize,
      current: num,
      postType: 'chapter',
      sorter: {"createTime":"descend"},
      path
    });
    setLoading(false);
    if (res && res.data) {
      const {rows = [], total = 0, current = 1, pageSize = count} = res.data;
      if (total === 0) { // 结果集为空时
        return;
      }

      const state = {
        ...data,
        list: data.list.concat(rows), total, current, pageSize, hasMore: true,
      };

      setData(state);
      setCur(num+1);
    }
  };

  useEffect(async () => {
    const res = await queryProduct({id: params.bookId});

    if (res && res.data) {
      // 生成tdk和面包屑数据，并共享给ProLayout
      await genTdkCrumbs(res.data, dispatch, '章节列表', '章节列表 - ');
    }
  }, []);

  const star = async (p) => {
    if (!p)
      return;
    const res = await starObject(p);
    if (res && res.data) {
      const listData = [];
      const {list} = data;

      for (let i = 0, len = list.length; i < len; i += 1) {
        let post = list[i];
        if (post.id === p.id) {
          if (p.path === '/cms/star') {
            const c = post.starCount + res.data;
            post = {...post, starCount: c + 1 === 0 ? 0 : c};
          } else {
            const c = post.likeCount + res.data;
            post = {...post, likeCount: c + 1 === 0 ? 0 : c};
          }
        }
        listData.push(post);
      }
      setData({...data, list: listData});
    }
  };

  const cardList = listSide && (
    <List
      rowKey="id"
      grid={{
        gutter: 24, xs: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1,
      }}
      dataSource={listSide}
      renderItem={({cover, id, members, postTitle, subTitle, updateTime}) => (
        <List.Item>
          <Link to={`/product-${id}.html`} >
            <Card className={styles.card} hoverable
                  cover={<img alt={postTitle} src={cover}/>}>
              <Card.Meta
                title={postTitle}
                description={
                  <Paragraph
                    className={styles.item}
                    ellipsis={{
                      rows: 2,
                    }}
                  >
                    {subTitle}
                  </Paragraph>
                }
              />
              <div className={styles.cardItemContent}>
                <span>{moment(updateTime).fromNow()}</span>
                <div className={styles.avatarList}>
                  <AvatarList size="small">
                    {genAvatars(`${id}-read-`, members)}
                  </AvatarList>
                </div>
              </div>
            </Card>
          </Link>
        </List.Item>
      )}
    />
  );

  return (
    <PageContainer title={false}>
      <GridContent>
        <Row gutter={24}>
          <Col lg={6} md={24}>
            <Card title="热门排行推荐" className={styles.hotRec} bordered={false} style={{ marginBottom: 24, }} >
              {cardList}
            </Card>
          </Col>
          <Col lg={18} md={24}>
            <Card className={styles.tabsCard} bordered={true} >
              {data.list && <Chapters fetchMore={fetchMore} list={data.list} pageSize={data.pageSize} loading={loading} total={data.total} cur={cur} star={star} isBook={1}/>}
            </Card>
          </Col>
        </Row>
      </GridContent>
    </PageContainer>
  );
};

export default connect(({user}) => ({
  tdk: user.tdk, // 追加的tdk信息
}))(Read);