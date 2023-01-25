import React, {useEffect} from 'react';
import {PageContainer} from '@ant-design/pro-layout';
import { connect } from 'umi';
import {genTdkCrumbs} from "@/utils/utils";
import {fetchSeoCrumbs} from "@/pages/home/service";
import Chapters from "@/components/UserCenterList/Chapters";

/**
 * 个人中心-信息、作品列表模板
 *
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
const InfoList = (props) => {
  const {
    dispatch,
    url, // location url: ${match.url}
    industryType, // 行业门类: ${match.industryType}
    slugTerm, // 分类别名：${match.slugCategory}|${match.slugTag}
    id,
    pubType,
    categoryList, tagData,
  } = props;

  let path;
  if (id) {
    path = industryType ? `/info/${industryType}/author/${id}.html` : `/info-author/${id}.html`;
  } else {
    path = url;
  } // 只有内容分类时，应该请求分类存档

  useEffect(async () => {

    const res = await fetchSeoCrumbs({industryType, slugTerm, tempType: 'archives'});
    if (res && res.data) {
      // 生成tdk和面包屑数据，并共享给ProLayout
      await genTdkCrumbs({seoCrumbs: res.data}, dispatch, id ? undefined : '存档列表', '作者存档 - ');
    }
  }, [url, pubType]);

  const body = (<>{<Chapters key={pubType} title="存档列表" slugTerm={slugTerm} industryType={industryType} path={path} pubType={pubType} dispatch={dispatch}
                             categoryList={categoryList} tagData={tagData}/>}</>);

  return (
    url ? (<PageContainer title={false} >{body}</PageContainer>) : body
  );
};

export default connect(({user}) => ({
  tdk: user.tdk, // 追加的tdk信息
}))(InfoList);