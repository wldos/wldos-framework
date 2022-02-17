import {Avatar, Card, Col, List, Row, Typography} from 'antd';
import React, {useEffect, useState} from 'react';
import {GridContent, PageContainer} from '@ant-design/pro-layout';
import {Link, connect} from 'umi';
import styles from './style.less';
import moment from "moment";
import {genAvatars, genTdkCrumbs} from "@/utils/utils";
import {queryListSideCar} from "@/pages/home/service";
import AvatarList from "@/components/AvatarList";
import Title from "antd/lib/typography/Title";
import {queryArticle} from "@/pages/book/article/service";
import Comments from "@/pages/book/detail/components/Comments";
import Share from "@/components/share";

const {Paragraph} = Typography;

const Article = (props) => {
  const {dispatch, match, } = props;

  const [article, setArticle] = useState(undefined);
  const [listSide, setList] = useState(undefined);

  useEffect(async () => {
    const {params} = match;
    let res = await queryArticle({id: params.id});
    let temp;
    if (res && res.data) {
      temp = res.data;
      // 生成tdk和面包屑数据，并共享给ProLayout
      await genTdkCrumbs(temp, dispatch, '正文', '');
      setArticle(res.data);
    }
    const { contentType } = temp || {};
    res = await queryListSideCar({
      pageName: 'product',
      contentType,
    });

    if (res?.data) {
      setList(res.data.rows);
    }
  }, [match.url]);

  const cardList = listSide && (
    <List
      grid={{
        gutter: 24, xs: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1,
      }}
      dataSource={listSide}
      renderItem={({cover, id, members, postTitle, subTitle, updateTime}, index) => (
        <List.Item key={`${id}-prod-${index}`}>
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
                    {
                      genAvatars(`${id}-article-`, members)
                    }
                  </AvatarList>
                </div>
              </div>
            </Card>
          </Link>
        </List.Item>
      )}
    />
  );

  const titleStyle = {
    marginBottom: '8px',
    paddingBottom: '8px',
    lineHeight: '40px',
    fontSize: '28px',
    fontWeight: '500',
    borderBottom: '2px solid #f4f4f4'
  };

  const enumTags = (tags = [], contentType = '') => {
    const temp = [];
    for (let i = 0, len = tags.length; i < len; i += 1) {
      const tag = tags[i];
      if (tag)
        temp.push((<Link key={`${tag.id}-art-tag-${i}`} to={`/archives/${contentType}/tag/${tag.slug}`}>{i<=len-2 ? `${tag.name}, ` : `${tag.name}`}</Link>));
    }
    return temp;
  };

  const articleBody = article && (
    <Typography>
      <Title level={2} style={titleStyle}>{article.postTitle}</Title>
      <div className={styles.postMeta}>
        <Avatar
          key={1}
          src={article.member.avatar}
          tips={article.member.nickname}
        />{' '}
        <Link to={`/archives/${article.contentType}/author/${article.member.id}.html`}>{article.member.nickname}</Link>
        <em>{moment(article.updateTime).format('YYYY-MM-DD HH:mm')}</em>
        {' '}阅读 {article.views}
      </div>
      <div className={styles.entry} dangerouslySetInnerHTML={{ __html: article.postContent}}>
      </div>
      <Share style={styles.share} title={article.postTitle || '无标题'} src={'@/assets/log.svg'}/>
      <div className={styles.postMetaBottom}>
        <div className={styles.tags}>
        <span>
          tags: {article.tags && enumTags(article.tags, article.contentType)}
        </span>
        </div>
      </div>
      <div className={styles.postPrevNext}>
        {article.prev && (<><strong>上一篇</strong>：<Link to={`/archives-${article.prev.id}.html`} rel="prev">{article.prev.postTitle}</Link><br/></>)}
        {article.next && (<><strong>下一篇</strong>：<Link to={`/archives-${article.next.id}.html`} rel="next">{article.next.postTitle}</Link></>)}
      </div>
        <div className={styles.relatedPost}>
          <h2>相关内容</h2>
          {
            article.relPosts?.length > 0 && (
              <List
                grid={{
                  gutter: 24, xs: 1, sm: 1, md: 2, lg: 2, xl: 2, xxl: 2,
                }}
                dataSource={article.relPosts}
                renderItem={(item, index) => (
                  <List.Item key={`${item.id}-rel-${index}`}>
                    <Link to={`/archives-${item.id}.html`} >
                      {item.postTitle}
                    </Link>
                  </List.Item>
                )}
              />
            )
          }
        </div>
        <div className={styles.clearfix}/>
        <div className={styles.comment}>
          <div className={styles.clearfix}/>
          <h3>在线评论</h3>
          <Comments id={article.id}/>
        </div>
    </Typography>
);

return (
  <PageContainer title={false}>
    <GridContent>
      <Row gutter={24}>
        <Col lg={6} md={24}>
          <Card title="热门排行推荐" className={styles.hotRec} bordered={false}
                style={{marginBottom: 24,}}>
            {cardList}
          </Card>
        </Col>
        <Col lg={18} md={24}>
          <Card className={styles.tabsCard} bordered={true}>
            {articleBody}
          </Card>
        </Col>
      </Row>
    </GridContent>
  </PageContainer>
);
};

export default connect(({ user } ) => (
  {
    tdk: user.tdk, // 追加的tdk信息
  }
))(Article);