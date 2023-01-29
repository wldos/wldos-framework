import React, {Component} from 'react';
import {connect} from 'umi';
import {Button, message} from 'antd';
import {PlusOutlined} from '@ant-design/icons';
import styles from './style.less';
import HomeOutlined from "@ant-design/icons/HomeOutlined";
import Chapter from "@/pages/book/components/chapter";
import BookList from "@/pages/book/components/booklist";
import BookView from "@/pages/book/components/BookView";
import workflow from '@/assets/workflow.png';
import EditBookForm from "@/pages/book/components/EditBookForm";
import {addBook} from "@/pages/book/service";

class Book extends Component {
  main = undefined;

  constructor(props) {
    super(props);
    this.state = {
      mode: 'inline',
      modalVisible: false,
    };
  }

  componentDidMount() {
    this.query(this.props.dispatch, this.props.match);
    this.queryCategory(this.props.dispatch);
    this.queryTag(this.props.dispatch);
    window.addEventListener('resize', this.resize);
    this.resize();
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.resize);
  }

  query = (dispatch, match) => {
    const {path, params} = match;
    if (path === '/space/book') {
      this.queryBooks(dispatch, params, (res) => {
        const {data: {rows = [],},} = res;
        if (rows?.length) {
          this.queryCurrentBook(dispatch, {
              bookId: rows[0].id
            },
            (resp) => this.callback4Chapter(dispatch, resp),
          )
        }
      });
    } else if (path === '/space/book/:bookId/chapter/:chapterId') {
      if (this.props.book.length === 0) {
        this.queryBooks(dispatch, params, null);
      }
      if (!this.props.currentBook?.id) {
        this.queryCurrentBook(dispatch, params, null);
      }
      this.queryCurrentChapter(dispatch, params);
    } else { // match '/space/book/:bookId'
      if (this.props.book.length === 0) {
        this.queryBooks(dispatch, params, null);
      }
      this.queryCurrentBook(dispatch, params,
        (res) => this.callback4Chapter(dispatch, res),
      );
    }
  }

  callback4Chapter = (dispatch, resp) => {
    if (resp.message === 'ok') {
      const {id: bookId, chapter} = resp.data;
      if (chapter && chapter.length > 0) {
        const {id: chapterId} = chapter[0];
        this.queryCurrentChapter(dispatch, {bookId, chapterId});
      } else {
        this.queryCurrentChapter(dispatch, {bookId, chapterId: ''});
      }
    }
  };

  queryBooks = (dispatch, params, callback) => {
    dispatch({
      type: 'bookSpace/fetchBook',
      payload: {
        pubType: 'book', // 完整系统应该有菜单传递
        current: 1,
        pageSize: 50, // 普通会员最多50个作品
        sorter: {"createTime":"descend"}
      },
      callback,
    });
  };

  queryCurrentBook = (dispatch, params, callback) => {
    dispatch({
      type: 'bookSpace/fetchCurrentBook',
      payload: {
        bookId: params.bookId,
      },
      callback,
    });
  };

  queryCurrentChapter = (dispatch, params) => {
    dispatch({
      type: 'bookSpace/fetchCurrentChapter',
      payload: {
        bookId: params.bookId,
        chapterId: params.chapterId,
      },
    });
  };

  resize = () => {
    if (!this.main) {
      return;
    }

    requestAnimationFrame(() => {
      if (!this.main) {
        return;
      }

      let mode = 'inline';
      const {offsetWidth} = this.main;

      if (this.main.offsetWidth < 641 && offsetWidth > 400) {
        mode = 'horizontal';
      }

      if (window.innerWidth < 768 && offsetWidth > 400) {
        mode = 'horizontal';
      }

      this.setState({ mode });
    });
  };

  queryCategory = (dispatch) => {
    dispatch({
      type: 'bookSpace/fetchCategory',
    });
  };

  queryTag = (dispatch) => {
    dispatch({
      type: 'bookSpace/fetchTag',
    });
  };

  setModalVisible = (bl) => {
    this.setState({modalVisible: bl});
  };

  addChapter = (currentBook) => {
    const {dispatch} = this.props;
    const { id, industryType } = currentBook;
    if (!id) {
      message.info('请先创建作品');
      return;
    }

    dispatch({
      type: 'bookSpace/addChapter',
      payload: {
        parentId: id,
        industryType,
      },
    });
  };

  addBook = async (bookInfo) => {
    const hide = message.loading('正在创建');

    try {
      const res = await addBook({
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
      const { id, error }= res?.data || {};

      if (!id) {
        message.error(error?? '信息保存异常').then();
        return false;
      }
      this.query(this.props.dispatch, {path: '/space/book'});
      hide();
      message.success('创建成功');
      return true;
    } catch (error) {
      hide();
      message.error('创建失败请重试！');
      return false;
    }
  };

  render() {
    const {
      dispatch,
      // book,
      currentBook,
      currentChapter,
      categories,
      tagData,
      match,
    } = this.props;

    const {mode, modalVisible} = this.state;

    return (
      <div
        className={styles.main}
        ref={(ref) => {
          if (ref) {
            this.main = ref;
          }
        }}
      >
        <div className={`${styles.leftMenu} ${styles.book}`}>
          <div>
            <Button type="primary" shape="round" style={{
              marginLeft: 2,
            }} href="/" target="_parent"><HomeOutlined/>返首页</Button>
            <Button type="text" style={{
              marginLeft: 2,
            }} onClick={() => this.setModalVisible(true)}><PlusOutlined/>新建作品</Button>
          </div>
          <div>
            <BookList {...{
              queryBook: this.query,
              match,
              mode,
            }} />
          </div>
        </div>
        <div className={styles.right}>
          <div
            className={styles.main}
          >
            <div className={`${styles.leftMenu} ${styles.chapter}`}>
              <div>
                <Button type="text" style={{
                  marginLeft: 2,
                }} onClick={() => this.addChapter(currentBook)}
                ><PlusOutlined/>添加内容</Button>
              </div>
              <div>
                <Chapter {...{
                  mode,
                  match,
                  queryBook: this.query,
                }}/>
              </div>
            </div>
            <div className={styles.right}>
              {currentBook?.chapter?.length > 0 ? <BookView {...{dispatch, currentChapter}} /> :
                <div className={styles.flow}>
                  <img alt="WLDOS" src="https://www.wldos.com/store/wldos.svg"/>
                </div>
              }
            </div>
          </div>
        </div>
        {modalVisible ? (<EditBookForm
          onSubmit={async (value) => {
            const success = await this.addBook(value);

            if (success) {

              this.setModalVisible(false);
            }
          }}
          onCancel={() => {
            this.setModalVisible(false);
          }}
          updateModalVisible={modalVisible}
          values={{}}
          categories={categories}
          tagData={tagData}
        />) : null}
      </div>
    );
  }
}

export default connect(({bookSpace, loading}) => ({
  book: bookSpace.book,
  currentBook: bookSpace.currentBook,
  currentChapter: bookSpace.currentChapter,
  categories: bookSpace.categories,
  tagData: bookSpace.tagData,
  loading: loading.models.bookSpace,
}))(Book);
