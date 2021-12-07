import React from 'react';
import {Link} from 'umi';
import moment from 'moment';
import styles from './index.less';
import {Avatar} from "antd";

const ChapterListContent = ({ data: { id, postExcerpt, createBy, updateTime, member }, contentType }) => (
  <div className={styles.listContent}>
    <div className={styles.description} dangerouslySetInnerHTML={{__html: `${postExcerpt} ...`}} />
    {member && (
    <div className={styles.extra}>
      <Avatar
        src={member.avatar}
        tips={member.nickname}
      />
      <Link to={`/archives/${contentType}/author/${createBy}.html`}>{member.nickname.length > 2 ? `${member.nickname.substring(0, 2)}...` : `${member.nickname}`}</Link>{' 发布于'}
      <em>{moment(updateTime).format('YYYY-MM-DD HH:mm')}</em>
    </div>)}
  </div>
);

export default ChapterListContent;
