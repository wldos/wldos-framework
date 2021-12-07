import {Menu, Popover} from "antd";
import React from "react";
import {connect, Link} from "umi";
import styles from "@/pages/book/style.less";
import {SettingOutlined} from "@ant-design/icons";

const {Item} = Menu;

const BookList = (props) => {
  const {
    dispatch,
    book,
    currentBook,
    queryBook,
    mode,
  } = props;

  const rendItem = (id) => (
    <div className={styles.itemList}>
      <ul>
        <li>
          <a onClick={() => {}}>修改信息</a>
        </li>
        <li>
          <a onClick={() => {}}>删除作品</a>
        </li>
      </ul>
    </div>
  );

  const getMenu = (bookList, selKey) => {
    return bookList?.length ? bookList.map(({id, postTitle}) =>
      <Item key={id} title={postTitle} onContextMenu={(e) => {document.getElementById("config").click();}}>
        {id === selKey && <div id="config" className={styles.config} onClick={(e) => {e.stopPropagation();alert('待实现');}}>
          <Popover placement="bottomLeft" title={false} content={rendItem(id)} trigger="click">
            <SettingOutlined />
          </Popover>
        </div>}
        <Link to={`/space/book/${id}`} >{postTitle}</Link>
      </Item>)
    : "";
  };

  return (
    <Menu key="book" mode={mode} selectedKeys={currentBook.id}
      defaultSelectedKeys={[book?.length ? book[0].id : '']}
      onClick={(key) => {
        queryBook(dispatch, {
          path: '/space/book/:bookId',
          params: {...props.match.params, bookId: key.key}
        });
      }}
    >
      {getMenu(book, currentBook.id)}
    </Menu>
  );
};

export default connect(({bookSpace, loading}) => ({
  book: bookSpace.book,
  currentBook: bookSpace.currentBook,
  loading: loading.models.bookSpace,
}))(BookList);
