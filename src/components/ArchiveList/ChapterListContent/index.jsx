import React from 'react';
import {Link} from 'umi';
import moment from 'moment';
import styles from './index.less';
import {Avatar} from "antd";

const ChapterListContent = ({ data: { id, pubExcerpt, createBy, updateTime, member }, industryType, isBook }) => (
  <div className={styles.listContent}>
    <div className={styles.description} dangerouslySetInnerHTML={{__html: !isBook ? `${pubExcerpt} ... <a href="/archives-${id}.html">>>全文</a>`
    : `${pubExcerpt} ... <a href="/product-${id}.html" target="_blank">>>详情</a>`}} />
    {member && (
    <div className={styles.extra}>
      <Avatar
        src={member.avatar}
        tips={member.nickname}
      />
      <Link to={`/archives/${industryType}/author/${createBy}.html`}>{member.nickname.length > 2 ? `${member.nickname.substring(0, 2)}...` : `${member.nickname}`}</Link>{' 发布于'}
      <em>{moment(updateTime).format('YYYY-MM-DD HH:mm')}</em>
    </div>)}
  </div>
);

export default ChapterListContent;
