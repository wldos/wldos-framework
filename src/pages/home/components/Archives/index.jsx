import { Card, Col, Row } from 'antd';
import React, {useEffect, useState} from 'react';
import {GridContent, PageContainer} from '@ant-design/pro-layout';
import { connect } from 'umi';
import styles from './style.less';
import {queryBookList, queryListSideCar} from "@/pages/home/service";
import SideCar from "@/pages/home/components/SideCar";
import {genTdkCrumbs} from "@/utils/utils";
import Chapters from "@/components/ArchiveList/Chapters";
import {fetchSeoCrumbs} from "@/pages/home/service";
import {starObject} from "@/components/ArchiveList/Chapters/service";

/**
 * 存档列表模板
 *
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
const Archives = (props) => {
  const {
    dispatch,
    count, // 初始页内记录数: 16
    url, // location url: ${match.url}
    pageName, // 侧边栏定位页名称: 'product'|'archive'|'tag'...
    contentType, // 内容类型: ${match.contentType}
    slugTerm, // 分类别名：${match.slugCategory}|${match.slugTag}
  } = props;

  let path;
  if (contentType) {
    path = slugTerm ? `/archives/${contentType}/category/${slugTerm}` : `/archives/${contentType}`;
  } else {
    path = url;
  } // 只有内容分类时，应该请求分类存档

  const [cur, setCur] = useState(1);
  const [listSide, setList] = useState(undefined);
  const [data, setData] = useState({list: [], total: 0, pageSize: count, current: 1,});
  const [loading, setLoading] = useState(false);

  useEffect(async () => {
    const res = await queryListSideCar({
      pageName,
      contentType,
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
      contentType,
      sorter: {"updateTime":"descend"},
      path
    });

    if (res && res.data) {
      const {rows = [], total = 0, current = 1, pageSize = count} = res.data;
      setData({list: rows, total, current, pageSize,});
      setCur(cur+1);
    }
    setLoading(false);
  }, [url]);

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
      contentType,
      sorter: {"updateTime":"descend"},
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

    const res = await fetchSeoCrumbs({contentType, slugTerm, tempType: 'archives'});
    if (res && res.data) {
      // 生成tdk和面包屑数据，并共享给ProLayout
      await genTdkCrumbs({seoCrumbs: res.data}, dispatch, '存档列表', '');
    }
  }, [url]);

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

  const body = (<GridContent className={styles.listWidth}>
    <Row gutter={24}>
      <Col lg={6} md={24}>
        <Card title="热门排行推荐" className={styles.hotRec} bordered={false} style={{ marginBottom: 24, }} >
          {listSide && <SideCar listSide={listSide}/>}
        </Card>
      </Col>
      <Col lg={18} md={24}>
        <Card className={styles.tabsCard} bordered={true} >
          {data.list && <Chapters fetchMore={fetchMore} list={data.list} pageSize={data.pageSize}
                                  loading={loading} total={data.total} cur={cur} contentType={contentType} star={star}/>}
        </Card>
      </Col>
    </Row>
  </GridContent>);

  return (
    url === '/' ? body : (<PageContainer title={false} >
      {body}
    </PageContainer>)
  );
};

export default connect(({user}) => ({
  tdk: user.tdk, // 追加的tdk信息
}))(Archives);