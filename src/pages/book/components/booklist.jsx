import {Menu, message, Popconfirm, Popover} from "antd";
import React, {useEffect, useState} from "react";
import {connect, Link} from "umi";
import styles from "@/pages/book/style.less";
import {QuestionCircleOutlined, SettingOutlined} from "@ant-design/icons";
import {
  deleteInfo,
  preUpdate,
  updateInfo
} from "@/pages/book/create/service";
import EditBookForm from "@/pages/book/components/EditBookForm";

const {Item} = Menu;


// react的精髓在于组件化，凡是运行时遵循事件驱动变化的部分，都应组件化，然后维护组件生命周期
// 组件化的中心思想是系统边界和时间边界，就是尽可能把发生在同一时间段内的网页元素组成一个组件，
// 能够影响一个组件状态变化的因素有两个，一个是前端用户的操作改变了组件的状态，另一个是触发与后端的交互，
// 来自后端的数据将更新组件的状态，这两个状态一个发生在组件与用户的界面上，另一个发生在组件与后端请求的界面上。
// 用户界面上发生的状态变化用前端state表达，这是由前端浏览器驱动和渲染的，与后端交互界面上发生的状态变化记录
// 在模型state里，由基于redux的dva框架托管，这两个state是异步的关系，他们只与其所属的组件发生直接关系，他们之间没有直接关联。
// 这样，组件初始化时的初始状态应该在组件内明确设定，如果初始状态来自前端，则从前端state给出默认值然后在return组件时引用，如果是来自后端，则必须从props中取出默认值，然后传给组件，不可以setstate然后取state。
// 根据以上，在划分组件时遵循：一个完整的用户交互界面只应该有一个顶级父组件，其余都是他的子组件，定义前端state和后端state的交互逻辑应该来自父组件，而子组件仅处理与本组件渲染有关的加工处理，其操作数据、操作方法等尽可能
// 引自父组件，父组件通过props传递必要的参数簇。这就是一个整体、多个局部的关系，从局部看，每个组件都是一个完整的组件，从整体看，又分为父子组件，父组件组织子组件在界面上的位置，子组件依赖于父组件的props
// 在整个组件发生交互重新渲染时，遵循同步规则和异步规则，有依赖关系的组件是同步渲染，无依赖关系的组件是异步渲染，同步渲染发生在父与子、级联组件之间，为了保持同步应该有一个出口处理与后台的交互，有一个入口处理用户的操作或输入，
// 为了同步执行，父调子或者子调父的方法时，都必须传递上文的dispatch到调用方法以触发dva执行下文对后台的访问，
// 默认在父组件定义和执行，然后子组件或者子级联组件仅接收变化的状态，或者通过组件引用ref的方式在上级组件触发事件时显式调用子组件的setstate更改其状态实现局部刷新。
// 事件驱动是组件渲染的起点，对一个界面发生的事件操作分为：用户界面操作（鼠标或键盘操作）和浏览器重新请求（刷新或重新请求），应该统一这两种操作的处理方法，主要是用统一的参数接收方法和统一的处理方法，后者属于组件初始化操作
// 如果是过程中发生的，则还需要保持已有的state状态（前后端均有），否则按初始化处理。
// 为了更好地适应pc seo，建议使用路由驱动传递参数，组件内部采用props.match接收参数。
export const updateBook = async (bookInfo) => {
  const hide = message.loading('正在配置');

  try {
    const res = await updateInfo({
      id: bookInfo.id,
      pubTitle: bookInfo.pubTitle,
      subTitle: bookInfo.subTitle,
      province: bookInfo.province,
      city: bookInfo.city,
      ornPrice: bookInfo.ornPrice,
      contact: bookInfo.contact,
      telephone: bookInfo.telephone,
      pubContent: bookInfo.pubContent,
      privacyLevel: bookInfo.privacyLevel,
      cover: bookInfo.cover,
      mainPic1: bookInfo.mainPic1,
      mainPic2: bookInfo.mainPic2,
      mainPic3: bookInfo.mainPic3,
      mainPic4: bookInfo.mainPic4,
      tagIds: bookInfo.tagIds,
      termTypeIds: bookInfo.termTypeIds,
    });
    if (res?.data !== 'ok') {
      message.error(res?.data.error?? '信息保存异常').then();
      return false;
    }
    hide();
    message.success('配置成功');
    return true;
  } catch (error) {
    hide();
    message.error('配置失败请重试！');
    return false;
  }
};

const removeOne = async (currentBook) => {
  if (!currentBook) return true;

  if (currentBook.chapter.length > 0) {
    message.error("存在内容，请先删除内容");
    return false;
  }

  const hide = message.loading('正在删除');
  try {
    const res = await deleteInfo({
      id: currentBook.id,
    });
    hide();
    if (res?.data !== 'ok') {
      message.error(res.data);
      return false;
    }
    message.success('删除成功，即将刷新');
    return true;
  } catch (error) {
    hide();
    message.error('删除失败，请重试');
    return false;
  }
};

const BookList = (props) => {
  const {
    dispatch,
    book,
    currentBook,
    queryBook,
    categories,
    tagData,
    mode,
  } = props;

  const [updateModalVisible, handleUpdateModalVisible] = useState(false);
  const [bookInfo, setBookInfo] = useState({});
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

  const rendItem = (curBook) => (
    <ul style={{padding: '0', marginLeft: -10}}>
        <li>
          <a onClick={async () => {
            const res = await preUpdate({id: curBook.id});
            if (res?.data) {
              const {pubTypeExt, ...otherValues} = res.data;
              const realValues = {...otherValues, ...pubTypeExt};
              setBookInfo(realValues);
            }

            handleUpdateModalVisible(true);
            setVisible(false);
          }}>配置作品</a>
        </li>
        <li style={{marginTop: 5}}>
          <Popconfirm title="您确定要删除？" icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
              onConfirm={async () => {
                const res = await removeOne(curBook);
                if (res) {
                  dispatch({ // 转发可以跳过effects，直接请求reducer
                    type: 'bookSpace/delCurBook',
                    payload: {data: curBook},
                  });
                  setVisible(false);
                }
              }}>
            <a onClick={() => setVisible(false)}>删除作品</a>
          </Popconfirm>
        </li>
    </ul>
  );

  const getMenu = (bookList, curBook) => {
    // Link中对链接处理，如果当前章存在，并且属于当前作品，没必要再切换作品路由，保持章节路由不变，路由不变则页面不刷新，作品的配置控件就能生效
    return bookList?.length ? bookList.map(({id, pubTitle}) =>
        <Item key={id} title={pubTitle} onClick={(e) => {
          e.domEvent.stopPropagation();
          const config = document.getElementById("config");
          if (!config)
            return;
          const confPos = config.getBoundingClientRect();
          const eventX = e.domEvent.clientX;
          const eventY = e.domEvent.clientY;
          if (confPos.left < eventX && eventX < confPos.right && confPos.top < eventY && eventY < confPos.bottom) {
            config.click();
            setVisible(true);
          }
        }}>
          {id === curBook.id && <div className={styles.config}>
            <Popover placement="bottom" title={false} content={rendItem(curBook)} trigger="click" visible={visible}>
              <SettingOutlined id="config" onClick={(e) => {
                e.stopPropagation();
              }}/>
            </Popover>
          </div>}
          <Link
            to={`/space/book/${id}`}>{pubTitle}</Link>
        </Item>)
      : "";
  };

  return (
    <>
      <Menu key="book" mode={mode} selectedKeys={currentBook.id}
            defaultSelectedKeys={[book?.length ? book[0].id : '']}
            onClick={(key) => {
              if (currentBook.id !== key.key)
                queryBook(dispatch, {
                  path: '/space/book/:bookId',  // 初始化时path为父页面URL，与此路由不同，必须写死
                  params: {...props.match.params, bookId: key.key}
                });
            }}
      >
        {getMenu(book, currentBook)}
      </Menu>
      {bookInfo && Object.keys(bookInfo).length ? (
        <EditBookForm
          onSubmit={async (value) => {
            const success = await updateBook(value);

            if (success) {
              dispatch({ // 转发可以跳过effects，直接请求reducer
                type: 'bookSpace/updateCurBook',
                payload: {data: value},
              });
              handleUpdateModalVisible(false);
              setBookInfo({});
            }
          }}
          onCancel={() => {
            handleUpdateModalVisible(false);
            setBookInfo({});
          }}
          updateModalVisible={updateModalVisible}
          values={bookInfo}
          categories={categories}
          tagData={tagData}
        />
      ) : null}
    </>
  );
};

export default  connect(({bookSpace, loading}) => ({
  book: bookSpace.book,
  currentBook: bookSpace.currentBook,
  currentChapter: bookSpace.currentChapter,
  categories: bookSpace.categories,
  tagData: bookSpace.tagData,
  loading: loading.models.bookSpace,
}))(BookList);
