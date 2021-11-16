import React from 'react';
import { connect } from 'umi';
import Home from "@/pages/home/components/Product";
import Archives from "@/pages/home/components/Archives";

const Index = (props) => {
  const {match: {params: {contentType = 'annual', slugCategory}, url, path}, route,} = props;

  const {category, content, module} = route && route[path] || {}; // 取出路由信息：模板名称、内容类型、分类目录

  const state = {contentType, slugTerm: category?? slugCategory, url};

  // const [moduleName, setModuleName] = useState(undefined);


  // 首页模板组件库，不同域绑定不同首页模板，首页模板必须支持零参数访问
  // 变通动态路由：原来的路由配置中，对于前端有动态路由需求的所有路由都映射到本组件，然后在本组件建立真实组件库，并把match动态参数传递给他们(保证动态路由是绑定url的),
  // 最后，把这里配置的组件库的key同步维护到后端数据库，在后端定制菜单时绑定组件key。
  // 用户在浏览器访问时，默认取回的菜单集默认绑定了对应的组件key，请求某个菜单时路由到本组件，同时用菜单绑定的组件key匹配组件库取出真实的组件并渲染。这等价于框架的路由匹配。
  const moduleMap = { // '/'路由组件枚举，约定【枚举项名】等于【枚举组件包装类名】，比如module.default.type.WrappedComponent.name === 'Home'
    'default': <Home {...state} />, // 产品列表
    'portal': <Home {...state} />,  // 门户
    'archives': <Archives {...{...state, contentType: content?? 'article'}} count={16} pageName="product" />, // 博客
  };

  const body = module && moduleMap[module];

  return ( // 展示渲染目标
    <>{body || ''}</>
  );
};

export default connect(({ user, loading }) => ({
  route: user.route,
  loading: loading.effects['user/fetchCurrent'],
}))(Index);