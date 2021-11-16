import * as service from './service';

const Model = {
  namespace: 'bookSpace',
  state: {
    book: [], // 用户的年谱信息列表，后续功能：系统会根据起始年份和系统时间自动创建对应年数的章节，作者可以后续增加章节
    currentBook: {
      chapter: [], // 年谱编年列表，即章节列表
    }, // 当前年谱
    currentChapter: {}, // 当前篇章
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
          type: 'updateCurrentChapter',
          payload,
        });
    }
  },
  reducers: {
    saveBook(state, { payload }) {
      const {data: {rows = [], ...pageData}} = payload;
      return {...state, book: rows, ...pageData};
    },

    saveCurrentBook(state, { payload: {data = {}} }) {
      return {...state, currentBook: data };
    },

    addCurrentChapter(state, { payload: {data = {}} }) {
      state.currentBook.chapter.push(data);
      return {...state, currentChapter: data};
    },

    updateCurrentChapter(state, { payload: {data = {}} }) {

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

    saveCurrentChapter(state, { payload: {data = {}} }) {
      return {...state, currentChapter: data,};
    },
  },
};
export default Model;
