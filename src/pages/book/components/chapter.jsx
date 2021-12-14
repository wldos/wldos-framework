import React, {useEffect, useState} from 'react';
import {Menu, message, Popconfirm, Popover} from 'antd';
import {connect, Link} from "umi";
import styles from "@/pages/book/style.less";
import {QuestionCircleOutlined, SettingOutlined} from "@ant-design/icons";
import {deleteInfo} from "@/pages/book/create/service";

const {Item} = Menu;

const removeOne = async (id) => {
  if (!id) return true;

  const hide = message.loading('正在删除');
  try {
    await deleteInfo({
      id,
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

const Chapter = (props) => {
  const {
    dispatch,
    currentBook,
    currentChapter,
    mode,
    queryBook,
  } = props;

  const {id: bookId, chapter} = currentBook;
  const [visible, setVisible] = useState(false);

  const clickListen = () => setVisible(false);
  const keyupListen = (e) => {if (e.key === 'Escape') setVisible(false);};

  useEffect(() => {
    window.addEventListener('click', clickListen);
    window.addEventListener('keyup', keyupListen);
    return () => {
      window.removeEventListener('click', clickListen);
      window.removeEventListener('keyup', keyupListen);
    }
  }, []);

  const rendItem = (curCont) => (
    <ul style={{padding: '0'}}>
      <li>
        <Popconfirm title="您确定要删除？" icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
              onConfirm={async () => {
                const res = await removeOne(curCont.id);
                if (res) {
                  dispatch({
                    type: 'bookSpace/delCurChapter',
                    payload: {data: curCont},
                  });
                  setVisible(false);
                }
              }}>
          <a onClick={() => setVisible(false)}>删除此条</a>
        </Popconfirm>
      </li>
    </ul>
  );

  const getMenuChapter = (chapterList, curCont) => {
    return chapterList?.length ? chapterList.map(({id, postTitle}) =>
        <Item key={id} title={postTitle} onClick={(e) => {
          e.domEvent.stopPropagation();
          const config = document.getElementById("subConf");
          if (!config) {
            return;
          }
          const confPos = config.getBoundingClientRect();
          const eventX = e.domEvent.clientX;
          const eventY = e.domEvent.clientY;
          if (confPos.left < eventX && eventX < confPos.right && confPos.top < eventY && eventY < confPos.bottom) {
            config.click();
            setVisible(true);
          }
        }}>
          {id === curCont.id && <div className={styles.config}>
            <Popover placement="bottomRight" title={false} content={rendItem(curCont)} trigger="click" visible={visible}>
              <SettingOutlined id="subConf" onClick={(e) => {e.stopPropagation();}}/>
            </Popover>
          </div>}
          <Link to={`/space/book/${bookId}/chapter/${id}`}>{postTitle}</Link>
        </Item>)
      : "";
  };

  return (
    <Menu key="chapter" mode={mode}
          selectedKeys={currentChapter.id}
          defaultSelectedKeys={[chapter?.length ? chapter[0].id : '']}
          onClick={(key) => {
            if (currentChapter.id !== key.key)
            queryBook(dispatch, {
              path: '/space/book/:bookId/chapter/:chapterId',
              params: {...props.match.params, bookId, chapterId: key.key}
            });
          }}
    >
      {getMenuChapter(chapter, currentChapter)}
    </Menu>
  );
};

export default connect(({bookSpace, loading}) => ({
  currentBook: bookSpace.currentBook,
  currentChapter: bookSpace.currentChapter,
  loading: loading.models.bookSpace,
}))(Chapter);
