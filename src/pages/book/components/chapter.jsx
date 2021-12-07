import React, {useEffect, useState} from 'react';
import {Menu} from 'antd';
import {connect, Link} from "umi";
import styles from "@/pages/book/style.less";
import {SettingOutlined} from "@ant-design/icons";

const {Item} = Menu;

const Chapter = (props) => {
  const {
    dispatch,
    currentBook,
    currentChapter,
    mode,
    queryBook,
  } = props;

  const {id: bookId, chapter} = currentBook;

  const getMenuChapter = (chapterList, selKey) => {
    return chapterList && chapterList.length > 0 ? chapterList.map(({id, postTitle}) =>
        <Item key={id} title={postTitle}>
          {id === selKey && <div className={styles.config}><a onClick={() => {}} ><SettingOutlined /></a></div>}
          <Link to={`/space/book/${bookId}/chapter/${id}`}>{postTitle}</Link>
        </Item>)
      : "";
  };

  return (
    <Menu key="chapter" mode={mode}
          selectedKeys={currentChapter.id}
          defaultSelectedKeys={[chapter?.length ? chapter[0].id : '']}
          onClick={(key) => {
            queryBook(dispatch, {
              path: '/space/book/:bookId/chapter/:chapterId', // 初始化时path为父页面URL，与此路由不同，必须写死
              params: {...props.match.params, bookId, chapterId: key.key} // 路由参数匹配不到
            });
          }}
    >
      {getMenuChapter(chapter, currentChapter.id)}
    </Menu>
  );
};

export default connect(({bookSpace, loading}) => ({
  currentBook: bookSpace.currentBook,
  currentChapter: bookSpace.currentChapter,
  loading: loading.models.bookSpace,
}))(Chapter);
