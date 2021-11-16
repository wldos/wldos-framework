import React, {useEffect} from 'react';
import {Menu} from 'antd';
import {connect, Link} from "umi";

const {Item} = Menu;

const Chapter = (props) => {
  const {
    dispatch,
    currentBook,
    currentChapter,
    mode,
    queryBook,
    match,
  } = props;

  const {id: bookId, chapter} = currentBook;
  /*
  useEffect(async () => {
    await queryBook(dispatch);
  }, [match.url]); */

  const getMenuChapter = (chapterList) => {
    return chapterList && chapterList.length > 0 ? chapterList.map(({id, postTitle}) =>
        <Item key={id}><Link
          to={`/space/book/${bookId}/chapter/${id}`}>{postTitle}</Link></Item>)
      : "";
  };

  return (
    <Menu key="chapter" mode={mode}
          selectedKeys={currentChapter.id}
          defaultSelectedKeys={[chapter?.length > 0 ? chapter[0].id : '']}
          onClick={(key) => {
            queryBook(dispatch, {
              path: '/space/book/:bookId/chapter/:chapterId', // 初始化时path为父页面URL，与此路由不同，必须写死
              params: {...props.match.params, bookId, chapterId: key.key} // 路由参数匹配不到
            });
          }}
    >
      {getMenuChapter(chapter)}
    </Menu>
  );
};

export default connect(({bookSpace, loading}) => ({
  currentBook: bookSpace.currentBook,
  currentChapter: bookSpace.currentChapter,
  loading: loading.models.bookSpace,
}))(Chapter);
