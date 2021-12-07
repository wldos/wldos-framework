import React, {Component} from 'react';
import {connect} from 'umi';
import {Button} from 'antd';
import {PlusOutlined} from '@ant-design/icons';
import styles from './style.less';
import HomeOutlined from "@ant-design/icons/HomeOutlined";
import Chapter from "@/pages/book/components/chapter";
import BookList from "@/pages/book/components/booklist";
import BookView from "@/pages/book/components/BookView";
import workflow from '@/assets/workflow.png';

class Book extends Component {
  main = undefined;

  constructor(props) {
    super(props);
    this.state = {
      mode: 'inline',
    };
  }

  componentDidMount() {
    this.query(this.props.dispatch, this.props.match);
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
        const {data: {rows = [],}, message = ''} = res;
        if (message === 'ok') {
          if (rows.length > 0) {
            this.queryCurrentBook(dispatch, {
                bookId: rows[0].id
              },
              (resp) => this.callback4Chapter(dispatch, resp),
            )
          }
        }
      });
    } else if (path === '/space/book/:bookId/chapter/:chapterId') {
      if (this.props.book.length === 0) {
        this.queryBooks(dispatch, params, null);
      }
      if (this.props.currentBook &&
        this.props.currentBook.id === undefined) {
        this.queryCurrentBook(dispatch, params, null);
      }
      // console.log('queryCurrentChapter>>>', match, params);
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
        postType: 'book', // 完整系统应该有菜单传递
        current: 1,
        pageSize: 50, // 普通会员最多50个文集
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

  addChapter = (currentBook) => {
    const {dispatch} = this.props;
    const { id, contentType } = currentBook;
    if (id !== '')
      dispatch({
        type: 'bookSpace/addChapter',
        payload: {
          parentId: id,
          contentType,
        },
      });
  };

  render() {
    const {
      dispatch,
      // book,
      currentBook,
      currentChapter,
      match,
    } = this.props;

    const {mode} = this.state;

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
            }} href="/info/post/create" target="_parent"><PlusOutlined/>新建作品</Button>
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
                <div className={styles.flow}><img alt="workflow" src={workflow}/></div>}
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default connect(({bookSpace, loading}) => ({
  book: bookSpace.book,
  currentBook: bookSpace.currentBook,
  currentChapter: bookSpace.currentChapter,
  loading: loading.models.bookSpace,
}))(Book);
