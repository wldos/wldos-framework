import React, {useEffect, useState} from 'react';
import {PageContainer} from '@ant-design/pro-layout';
import {connect} from 'umi';
import {genTdkCrumbs} from "@/utils/utils";
import Chapters from "@/components/InfoList/Chapters";
import {fetchSeoCrumbs} from "@/pages/home/service";

/**
 * 供求信息列表模板
 *
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
const Info = (props) => {
  const {
    dispatch,
    url, // location url: ${match.url}
    page, // 当前页号
    pageUrl, // 带分页号的url
    count,
    industryType, // 行业门类: ${match.industryType}
    slugTerm, // 分类别名：${match.slugCategory}|${match.slugTag}
    id,
    pubType,
    match
  } = props;

  let path;
  if (id) {
    path = industryType ? `/info/${industryType}/author/${id}.html` : `/info-author/${id}.html`;
  } else {
    path = url?? (match?.url?? '');
  } // 只有内容分类时，应该请求分类存档

  const [title, setTitle] = useState('信息列表');

  useEffect(async () => {

    const res = await fetchSeoCrumbs({industryType, slugTerm, tempType: pubType === 'book' ? 'product' : 'info'});
    if (res && res.data) {
      // 生成tdk和面包屑数据，并共享给ProLayout
      setTitle(res.data.title);
      await genTdkCrumbs({seoCrumbs: res.data}, dispatch, id ? undefined : '信息列表', ' - ');
    }
  }, [url]);

  const body = (<Chapters title={title} slugTerm={slugTerm} industryType={industryType} path={path} pubType={pubType} url={url} count={count} page={page} pageUrl={pageUrl}/>);

  return (
    url === '/' ? body : (<PageContainer title={false} >{body}</PageContainer>)
  );
};

export default connect(({user}) => ({
  tdk: user.tdk, // 追加的tdk信息
}))(Info);