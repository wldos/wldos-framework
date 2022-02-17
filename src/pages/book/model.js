import * as service from './service';
import {queryTagSelect} from "@/pages/sys/tag/service";
import {queryLayerCategory} from "@/pages/sys/category/service";

const Model = {
  namespace: 'bookSpace',
  state: {
    book: [], // 用户的年谱信息列表，后续功能：系统会根据起始年份和系统时间自动创建对应年数的章节，作者可以后续增加章节
    currentBook: {
      chapter: [], // 年谱编年列表，即章节列表
    }, // 当前年谱
    currentChapter: {}, // 当前篇章
    categories: [],
    tagData: []
  },
  effects: { // 注意：payload等参数必须加大括号，表示一个key为payload的json，否则表示变量接收的是dispatch的参数（type、payload），后端将不能通过req.body获取
    * fetchBook({payload, callback}, {call, put}) {
      const response = yield call(service.queryBook, payload);
      yield put({
        type: 'saveBook',
        payload: response || {}
      });

      if (callback) {
        callback(response || {});
      }
    },

    * fetchCurrentBook({payload, callback}, {call, put}) {
      const response = yield call(service.queryCurrentBook, payload);
      yield put({
        type: 'saveCurrentBook',
        payload: response || {}
      });

      if (callback) {
        callback(response || {});
      }
    },

    * fetchCurrentChapter({payload}, {call, put}) {
      if (payload.chapterId === '') {
        yield put({
          type: 'saveCurrentChapter',
          payload: {},
        });
        return;
      }
      const response = yield call(service.queryCurrentChapter, payload);
      yield put({
        type: 'saveCurrentChapter',
        payload: response || {}
      });
    },

    * addChapter({payload}, {call, put}) {
      const response = yield call(service.addChapter, payload);
      yield put({
        type: 'addCurrentChapter',
        payload: response || {}
      });
    },

    * updateChapter({ payload }, { put }) {
      if (payload)
        yield put({
          type: 'updateCurChapter',
          payload,
        });
    },

    * fetchCategory({_}, {call, put}) {
      const res = yield call(queryLayerCategory, _);
      if (res?.data)
        yield put({
          type: 'saveCategory',
          payload: res.data
        });
    },

    * fetchTag({_}, {call, put}) {
      const res = yield call(queryTagSelect, _);
      if (res?.data)
        yield put({
          type: 'saveTag',
          payload: res.data
        });
    }
  },
  reducers: {
    saveBook(state, { payload }) {
      const {data: {rows = [], ...pageData}} = payload;
      return {...state, book: rows, ...pageData};
    },

    addCurrentBook(state, { payload: {data = {}} }) {
      if (!data)
        return state;
      state.book.push(data);
      return {...state, currentBook: data};
    },

    saveCurrentBook(state, { payload: {data = {}} }) {
      return {...state, currentBook: data };
    },

    updateCurBook(state, { payload: {data = {}}}) {
      const {postTitle, id} = data;

      const {book} = state;
      const books = [];
      for (let i = 0, len = book.length; i < len; i += 1) {
        const b = book[i];
        let newBook = { ...b };
        if (b.id === id) {
          newBook = {...newBook, postTitle};
        }
        books.push(newBook);
      }

      return {...state, book: books, currentBook: {...state.currentBook, postTitle}}
    },

    delCurBook(state, { payload: {data = {}}}) {
      const {id} = data;

      const {book} = state;
      const books = [];
      for (let i = 0, len = book.length; i < len; i += 1) {
        const b = book[i];
        if (b.id !== id) {
          books.push(b);
        }
      }

      return {...state, book: books, }
    },

    addCurrentChapter(state, { payload: {data = {}} }) {
      if (!data)
        return state;
      state.currentBook.chapter.push(data);
      return {...state, currentChapter: data};
    },

    updateCurChapter(state, { payload: {data = {}} }) {
      const {chapter} = state.currentBook;
      const chapters = [];
      for (let i = 0, len = chapter.length; i < len; i += 1) {
        const c = chapter[i];
        let newChapter = { ...c };
        if (c.id === data.id) {
          newChapter = data;
        }
        chapters.push(newChapter);
      }

      return {...state, /* currentChapter: data, */ currentBook: {...state.currentBook, chapter: chapters}};
    },

    delCurChapter(state, { payload: {data = {}} }) {
      const {chapter} = state.currentBook;
      const chapters = [];
      for (let i = 0, len = chapter.length; i < len; i += 1) {
        const c = chapter[i];
        if (c.id !== data.id) {
          chapters.push(c);
        }
      }

      return {...state, currentBook: {...state.currentBook, chapter: chapters}, currentChapter: chapters.length > 0 ? chapters[0] : {}};
    },

    saveCurrentChapter(state, { payload: {data = {}} }) {
      return {...state, currentChapter: data,};
    },

    saveCategory(state, action) {
      return {...state, categories: action.payload};
    },

    saveTag(state, action) {
      return {...state, tagData: action.payload};
    }
  },
};
export default Model;
