import request from '@/utils/request';
import config from '@/utils/config';

const { prefix } = config;

export async function queryCurrent() {
  return request(`${prefix}/user/currentUser`);
}

export async function queryBook(params) {
  return request(`${prefix}/space/book`, {
        params,
    });
}

export async function queryCurrentBook(params) {
  return request(`${prefix}/space/book/${params.bookId}`);
}

export async function queryCurrentChapter(params) {
    return request(`${prefix}/space/book/${params.bookId}/chapter/${params.chapterId}`);
}

export async function addChapter(params) {
    return request(`${prefix}/space/book/newChapter`, {
        method: 'POST',
        data: params,
    });
}

export async function saveChapter(params) {
  return request(`${prefix}/space/book/saveChapter`, {
    method: 'POST',
    data: params,
  });
}

export async function uploadFile(params) {
  return request(`${prefix}/space/upload/chapter`, {
    method: 'POST',
    data: params,
  });
}

// 单参数，也可以用?param=v&parma2=v2的方式，还可以用一个单独的{params}表示key为params的json
export async function queryCity(province) {
  return request(`/api/geographic/city/${province}`);
}
