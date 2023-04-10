import { isAuth} from "@/services/user";
import {history} from 'umi';

/*
let extraRoutes = [];

const mergeRoutes = (routeData = []) => {
  if (!Array.isArray(routeData)) return [];
  // console.log('开始合并：');
  return routeData.map(route => {
    // console.log('当前路由：', route, route.component);

    if (route.component) {
      if (typeof route.component === 'function')
        return route.component;
      // eslint-disable-next-line no-param-reassign,global-require,import/no-dynamic-require
      route.component = (component =>
      {
        // console.log('解析组件路径：', component, component.startsWith('./'), component.startsWith('../'));

        try {
          // eslint-disable-next-line no-nested-ternary,global-require,import/no-dynamic-require
          return component.startsWith('./') ? require(`@/pages/${component.substr(component.indexOf('/') + 1)}/index.jsx`).default
            // eslint-disable-next-line global-require,import/no-dynamic-require
            : (component.startsWith('../') ? require(`@/${component.substr(component.indexOf('/') + 1)}.jsx`).default
              // eslint-disable-next-line global-require
            : require('@/pages/404.jsx').default);
        }
        catch (e) {
          // console.log(e);
          // eslint-disable-next-line global-require,import/no-dynamic-require
          return require(`@/pages/${component.substr(component.indexOf('/') + 1)}.jsx`).default;
        }
      })(route.component);
      // console.log('合并处理结果====', route, route.component);
    }

    if (route.routes) {
      // console.log('存在子路由：', route.routes);
      // eslint-disable-next-line no-param-reassign
      route.routes = mergeRoutes(route.routes);
    }
    return route;
  });
}; */

/*
let dynamicRoute; // 后台获取的动态路由配置：{path: {module后端处理好的路由, category前端处理的一些参数}}
// 首页模板，其他模板请自行定制
const moduleDyn = ({module, category, slugCategory, url: pageUrl, page}) => {
  const state = {slugTerm: category?? slugCategory, url: '/', pageUrl, page};
  const moduleMap = {
    'product': <Product {...state} />,
    'category': <Category {...state} />,
    'archives': <Archives {...state} count={8} pageName="product" />,
    'admin': <Admin />,
  }

  if (module === 'admin') {
    history.push('/admin/sys');
    return (<></>);
  }

  const body = module && moduleMap[module];

  return (<>{body || ''}</>);
};


const modifyRoutes = (routeData = [], dynConf = {}) => {
  if (!Array.isArray(routeData)) return [];
  // console.log('开始合并：');
  for (let i = 0, len = routeData.length; i < len; i += 1) {
    const route = routeData[i];
    const { path, dynamic } = route;
    if (path && dynamic) {
      const redirectRoute = dynConf[path];
      const {module, category} = redirectRoute;
      if (module) {

        // eslint-disable-next-line no-param-reassign,global-require,import/no-dynamic-require
        routeData[i] = {...route, component: moduleDyn(module, category, null, null, null)};
      }
    }

    if (route.routes) {
      // eslint-disable-next-line no-param-reassign
      route.routes = modifyRoutes(route.routes, dynConf);
    }
  }
  return routeData;
};

export function patchRoutes({routes = []}) {
  modifyRoutes(routes, dynamicRoute);

  console.log('patchRoutes原路由：', routes);

  if(extraRoutes){
    const routeData = mergeRoutes(extraRoutes);
    console.log('合并前路由：', routeData);
    Object.assign(routes, routeData);

    console.log('patchRoutes后台路由：', routes);
    // console.log('合并后路由：',routes);
  }
  console.log('patchRoutes==rest===', rest);
} */
/*

export function render(oldRender) {
  fetchDynRoutes().then((res) => {
    if (res?.data)
      dynamicRoute = res.data;
    oldRender();
  });


  // 渲染之前做权限校验
   fetchRoutes().then((res) => {

     if (res?.data)
       extraRoutes = Route; // res.data;
     console.log('render: ', extraRoutes);
     oldRender();
   });
   isLogin().then(auth => {
     if (auth?.data.isLogin) { oldRender() }
     else {
       redirect();
       oldRender()
     }
   });
} */

export function onRouteChange({ location }) {
  const {pathname} = location;
  if (pathname === '/user/login' || pathname === '404')
    return;
  // 权限验证
  isAuth({route: pathname}).then((res) => {
    const code = res?.data;
    if (code === '401') {
      // console.log('onRouteChange: 401 location=', pathname);
      history.push('/user/login');
    }else if (code === '403') {
      // console.log('onRouteChange: 403 location=', pathname);
      history.push('404');
    }
  });
}

