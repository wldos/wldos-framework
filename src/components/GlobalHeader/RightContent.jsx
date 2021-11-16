/* import {Tooltip} from 'antd';
import {QuestionCircleOutlined} from '@ant-design/icons'; */
import React from 'react';
import {history, connect, SelectLang } from 'umi';
import Avatar from './AvatarDropdown';
import HeaderSearch from '../HeaderSearch';
import styles from './index.less';
import NoticeIconView from './NoticeIconView';
import {Button} from "antd";

const GlobalHeaderRight = (props) => {
    const {theme, layout, currentUser = {
        avatar: '',
        nickname: '',
    },} = props;
    let className = styles.right;

    if (theme === 'dark' &&  layout === 'top') {
        className = `${styles.right}  ${styles.dark}`;
    }
    const search = (pathname = '/search', value, type = 'book') => {
        const data = {wd: value, tp: type};
        const path = {
            pathname,
            state: data,
        };
        history.push(path);
    }

    return (
        <div className={className}>
            <HeaderSearch
                className={`${styles.action} ${styles.search}`}
                placeholder="站内搜索"
                defaultValue="个人年谱"
                options={[
                    {
                        label: <a onClick={() => search('/search', '个人年谱', 'book')}
                                  href="#">个人年谱</a>,
                        value: '个人年谱',
                    },
                    {
                        label: <a onClick={() => search('/search', '历史年谱', 'book')}
                                  href="#">历史年谱</a>,
                        value: '历史年谱',
                    },
                    {
                        label: <a onClick={() => search('/search', '秦始皇', 'book')}
                                  href="#">秦始皇</a>,
                        value: '秦始皇',
                    },
                    {
                        label: <a onClick={() => search('/search', '成吉思汗', 'book')}
                                  href="#">成吉思汗</a>,
                        value: '成吉思汗',
                    },
                ]}
                onSearch={value => {
                    search('/search', value, 'book');
                }}
            />
            {/* <Tooltip title="使用文档">
                <a
                    style={{
                        color: 'inherit',
                    }}
                    target="_blank"
                    href="https://www.xynp.com/help"
                    rel="noopener noreferrer"
                    className={styles.action}
                >
                    <QuestionCircleOutlined/>
                </a>
            </Tooltip> */}
            {
                currentUser && currentUser.nickname ? (<NoticeIconView/>) : ('')
            }
            <Avatar menu/>
            <SelectLang className={styles.action} />
            <span className={styles.action}>
                <Button
                    type="primary"
                    shape="round"
                    size="small"
                    href="/info/post/create"
                >发布信息</Button>
            </span>
        </div>
    )
}

export default connect(({ settings }) => ({
theme: settings.navTheme,
layout: settings.layout,
}))(GlobalHeaderRight);
