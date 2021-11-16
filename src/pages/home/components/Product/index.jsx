import React, {useEffect, useState,} from 'react';
import InfiniteScroll from 'react-infinite-scroller';
import {Card, List, Typography} from 'antd';
import {connect, Link} from 'umi';
import moment from "moment";
import styles from "./index.less";
import AvatarList from "@/components/AvatarList";
import {genAvatars, genTdkCrumbs} from "@/utils/utils";
import {fetchSeoCrumbs} from "@/pages/home/service";
import {PageContainer} from "@ant-design/pro-layout";

const {Paragraph} = Typography;

const Products = (props) => {
  const {
    dispatch,
    list = [],
    total,
    pageSize,
    loading,
    url,
    contentType,
    slugTerm,
  } = props;

  const [cur, setCur] = useState(1);
  useEffect(() => {
    dispatch({
      type: 'workBooks/fetch',
      payload: {
        pageSize,
        current: 1,
        postType: 'book',
        contentType,
        sorter: {"updateTime":"descend"},
        path: url
      },
    });
    setCur(cur+1);
  }, [url]);

  const fetchMore = (num) => {

    dispatch({
      type: 'workBooks/appendFetch',
      payload: {
        pageSize,
        current: num,
        postType: 'book',
        contentType,
        sorter: {"updateTime":"descend"},
        path: url
      },
    });

    setCur(num+1);
  };

  useEffect(async () => {
    const res = await fetchSeoCrumbs({contentType, slugTerm, tempType: 'product'});
    if (res && res.data) {
      // 生成tdk和面包屑数据，并共享给ProLayout
      await genTdkCrumbs({seoCrumbs: res.data}, dispatch, '产品列表', '');
    }
  }, [url]);

  const cardList = list && (
    <InfiniteScroll
      initialLoad={false}
      pageStart={0}
      loadMore={() => fetchMore(cur)}
      hasMore={total > (cur - 1) * pageSize}
    >
      <List
        rowKey="id"
        loading={loading}
        grid={{gutter: 24,xs: 1,sm: 2,md: 3,lg: 3,xl: 4,xxl: 4,}}
        dataSource={list}
        renderItem={(item) => (
          <List.Item>
            <Link to={`/product-${item.id}.html`} >
              <Card className={styles.card} hoverable
                    cover={<img alt={item.postTitle} src={item.cover}/>}>
                <Card.Meta
                  title={item.postTitle}
                  description={
                    <Paragraph
                      className={styles.item}
                      ellipsis={{
                        rows: 2,
                      }}
                    >
                      {item.subTitle}
                    </Paragraph>
                  }
                />
                <div className={styles.cardItemContent}>
                  <span>{moment(item.updateTime).fromNow()}</span>
                  <div className={styles.avatarList}>
                    {item?.members && <AvatarList size="small">
                      {genAvatars(`${item.id}-product-`, item.members)}
                    </AvatarList>}
                  </div>
                </div>
              </Card>
            </Link>
          </List.Item>
        )}
      />
    </InfiniteScroll>
  );

  const body = (<div className={styles.coverCardList}>
    <div className={styles.cardList}>{cardList}</div>
  </div>);
  return (
    url === '/' ? body : (<PageContainer title={false} >
      {body}
    </PageContainer>)
  );

};

export default connect(({workBooks, loading, user}) => ({
  list: workBooks.list,
  total: workBooks.total,
  pageSize: workBooks.pageSize,
  current: workBooks.current,
  loading: loading.models.workBooks,
  tdk: user.tdk, // 追加的tdk信息
}))(Products);
