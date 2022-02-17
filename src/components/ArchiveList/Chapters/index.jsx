import {LikeOutlined, MessageFilled, StarTwoTone} from '@ant-design/icons';
import {List, Pagination, Tag} from 'antd';
import React from 'react';
import {Link} from 'umi';
import ChapterListContent from '../ChapterListContent';
import styles from './index.less';
import InfiniteScroll from "react-infinite-scroller";

const Chapters = (props) => { // isBook=product表示是作品列表，否则是章节列表，如果为空是独立文章作品列表
  const {list = [], loading, fetchMore, pageSize, total, cur, star, isBook} = props;

  const IconText = ({icon, text, params}) => (
    <span>
      <a onClick={() => star(params)}>{icon}</a> {text}
    </span>
  );

  const enumTags = (tags = [], c) => {
    const temp = [];
    for (let i = 0, len = tags.length; i < len; i += 1) {
      const tag = tags[i];
      if (tag)
        temp.push((<Tag key={`${tag.id}-${i}`}><Link
          to={`/archives/${c}/tag/${tag.slug}`}>{tag.name}</Link></Tag>));
    }
    return temp;
  };

  return (
    <InfiniteScroll
      initialLoad={false}
      pageStart={0}
      loadMore={() => fetchMore(cur)}
      hasMore={total > (cur - 1) * pageSize}
    >
      <List
        size="large"
        className={styles.articleList}
        loading={loading}
        itemLayout="vertical"
        dataSource={list}
        renderItem={(item, i) => !isBook ? (
            <List.Item
              key={`${item.id}-${i}`}
              actions={[
                <IconText key="star" icon={<StarTwoTone/>} text={item.starCount}
                          params={{path: '/cms/star', id: item.id}}/>,
                <IconText key="like" icon={<LikeOutlined/>} text={item.likeCount}
                          params={{path: '/cms/like', id: item.id}}/>,
                <IconText key="message" icon={<MessageFilled/>} text={item.commentCount}/>,
              ]}
            >
              <List.Item.Meta
                title={
                  <Link className={styles.listItemMetaTitle}
                        to={item.postType === 'book' ? `/product-${item.id}.html` : `/archives-${item.id}.html`} rel="noreferrer">
                    {item.postTitle}
                  </Link>
                }
                description={
                  <span>
                  {item.tags && enumTags(item.tags, item.contentType)}
              </span>
                }
              />
              {item && <ChapterListContent data={item} contentType={item.contentType}/>}
            </List.Item>
          ) :
          (
            <List.Item
              key={`${item.id}-${i}`}
            >
              {
                isBook === 'product' ?
                  (<>
                    <List.Item.Meta
                      title={
                        <Link className={styles.listItemMetaTitle}
                              to={`/product-${item.id}.html`}
                              target="_blank"
                              rel="noreferrer">
                          {item.postTitle}
                        </Link>
                      }
                  />
                  {item && <ChapterListContent data={item} contentType={item.contentType} isBook={isBook}/>}
                    </>
                  )
                  : (
                    <Link className={styles.listItemMetaTitle}
                          to={`/archives-${item.id}.html`}
                          rel="noreferrer">
                      {`${total - i} ${item.postTitle}`}
                    </Link>
                  )
              }
            </List.Item>
          )
        }
      />
    </InfiniteScroll>
  );
};

export default Chapters;
