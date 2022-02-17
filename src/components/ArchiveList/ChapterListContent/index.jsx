import React from 'react';
import {Link} from 'umi';
import moment from 'moment';
import styles from './index.less';
import {Avatar} from "antd";

const ChapterListContent = ({ data: { id, postExcerpt, createBy, updateTime, member }, contentType, isBook }) => (
  <div className={styles.listContent}>
    <div className={styles.description} dangerouslySetInnerHTML={{__html: !isBook ? `${postExcerpt} ... <a href="/archives-${id}.html" rel="nofollow noreferrer">>>全文</a>`
    : `${postExcerpt} ... <a href="/product-${id}.html" rel="nofollow noreferrer" target="_blank">>>详情</a>`}} />
    {member && (
    <div className={styles.extra}>
      <Avatar
        src={member.avatar}
        tips={member.nickname}
      />
      <Link to={`/archives/${contentType}/author/${createBy}.html`} rel="noreferrer">{member.nickname.length > 2 ? `${member.nickname.substring(0, 2)}...` : `${member.nickname}`}</Link>{' 发布于'}
      <em>{moment(updateTime).format('YYYY-MM-DD HH:mm')}</em>
    </div>)}
  </div>
);

export default ChapterListContent;
