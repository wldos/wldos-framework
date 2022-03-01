import ProLayout from '@ant-design/pro-layout';
import React, {useEffect, useRef, useState} from 'react';
import {connect, history, Link, useIntl} from 'umi';
import {BackTop} from 'antd';
import RightContent from '@/components/GlobalHeader/RightContent';
import WldosFooterDom from '@/layouts/foot';
import styles from '@/wldos.less';
import {
  FormOutlined, HeartOutlined,
  HomeOutlined,
  SmileOutlined,
  TableOutlined,
  UnorderedListOutlined
} from "@ant-design/icons";
import {Helmet} from "react-helmet";
import {getHome} from "@/utils/utils";

const iconMap = {
  home: <HomeOutlined/>,
  smile: <SmileOutlined/>,
  form: <FormOutlined/>,
  list: <UnorderedListOutlined/>,
  table: <TableOutlined/>,
  heart: <HeartOutlined />,
};

const BasicLayout = (props) => {
  const {
    dispatch,
    children,
    location = {
      pathname: '/',
    },
    menuData, // 从后端取菜单数据,路由仍然配置在config中。
    tdk,
    site,
    loading,
    settings,
  } = props;
  const [seo, setSeo] = useState({title: '', keywords: '', description: '', logo: '', crumbs: []});
  const [collapsed, setCollapsed] = useState(false);
  /**
   * 因为权限已经在后端过滤，返回的都是有权限菜单，不必检查权限。（要求：除动态路由外，静态路由应该和菜单url相同，动态路由权限在API侧判断，主要包括数据权限和角色权限，数据权限发生在域、业务类型、租户、组织的边界）
   */
  const menuHandle = (menus) =>
    menus.map((item) => ({
      ...item,
      name: item.children && item.name ? <Link to={item.path}>{item.name}</Link> : item.name, // 解决非叶子节点不渲染菜单链接的问题
      icon: item.icon && iconMap[item.icon],
      children: item.children && menuHandle(item.children),
    }));

  const menuDataRef = useRef([]);
  // 用户刚打开网站，应该是游客，触发请求，后台判断header中的token
  useEffect(() => {
    if (dispatch) {
      dispatch({
        type: 'user/fetchCurrent',
      });
      dispatch({
        type: 'user/fetchSite',
      });
    }
  }, []);

  useEffect(() => { // 获取域信息
    if (site) {

      const {siteName, siteTitle, siteKeyword, siteDescription, siteLogo} = site;
      const pageDesc = siteTitle ? ` - ${siteName}` : '';
      const isHome = location.pathname === getHome();
      // 定义seo标签，首页取默认配置，内容页需要传递
      setSeo({
        // eslint-disable-next-line no-nested-ternary
        title: isHome ? (siteTitle?? '') : (tdk.title ? `${tdk.title}${pageDesc}` : ''),
        keywords: isHome ? siteKeyword : tdk.keywords || siteKeyword,
        description: isHome ? siteDescription : tdk.description || siteDescription,
        logo: siteLogo,
        crumbs: tdk.crumbs || [],
      });
    }
    // 自动回到顶部
    document?.getElementById('root').scrollIntoView(true);
  }, [tdk]);

  /**
   * init variables
   */
  const handleMenuCollapse = (payload) => {
    setCollapsed(payload);
  };

  const {formatMessage} = useIntl();  

  const wldosHeader = (
    /* 可自定义需不需要编码 */
    <Helmet encodeSpecialCharacters={false}>
      <html lang="zh_CN"/>
      <meta name="keywords" content={seo.keywords}/>
      <meta name="description" content={seo.description}/>
    </Helmet>
  );

  return (
    <>
      {wldosHeader}
      <ProLayout
        className={styles.topNavWldos}
        logo={seo.logo}
        // formatMessage={formatMessage} // 关掉国际化输出防止未作国际化处理时报错，不从menu改是因为top布局时menu设置menu={{loading, locale: false}}会导致刷新时多个齿轮效果
        menuDataRender={(md) => menuHandle(md && md.length>0 ? menuData.pushAll(md) : menuData)} // menuData 的 render 方法，用来自定义 menuData
        {...settings}
        menu={loading}
        collapsed={collapsed}
        onCollapse={handleMenuCollapse}
        onMenuHeaderClick={() => history.push('/')}
        title={seo.title}
        pageTitleRender = {(titleProps) => { // 完全自定义标题,冗余设置title属性是为了压制antd的默认标题
          return titleProps.title;
        }}
        menuItemRender={(menuItemProps, defaultDom) => {
          if ( // 自定义菜单项的 渲染 方法
            menuItemProps.isUrl ||
            !menuItemProps.path ||
            (location && location.pathname === menuItemProps.path)
          ) {
            return defaultDom;
          }
          return <Link to={menuItemProps.path}
                       target={menuItemProps.target?? '_self'}>{defaultDom}</Link>;
        }}
        breadcrumbRender={() => [
          { // 自定义面包屑的数据
            path: '/',
            breadcrumbName: formatMessage({
              id: 'menu.home',
            }),
          },
          ...seo.crumbs,
        ]}
        /* eslint-disable-next-line no-unused-vars */
        itemRender={(route, params, routes, paths) => { // 面包屑渲染逻辑，这里会影响children组件的自定义面包屑链接(自动添加当前pathname)，所以统一在此处实现，children只需要给model传参
          const last = routes.indexOf(route) === routes.length - 1;
          return last ? (
            <span>{route.breadcrumbName}</span>
          ) : (
            <Link to={route.path}>{route.breadcrumbName}</Link>
          );
        }}
        menuHeaderRender={(lgo/* , title */) => {
          if (!seo.logo) { return ''; }
          return lgo;
        }}
        // pageTitleRender={(siteSettings) => siteSettings.site}
        footerRender={() => <WldosFooterDom/>} // 如果组件内使用了connect，这里需要范围react标签组件(首字母大写)，否则直接返回组件变量
        rightContentRender={() => <RightContent/>}
        postMenuData={(menu) => { // 在显示前对菜单数据进行查看，修改不会触发重新渲染
          menuDataRef.current = menu || [];
          return menu || [];
        }}
      >
        {children}
      </ProLayout>
      <BackTop/>
    </>
  );
};

export default connect(({settings, user, loading}) => ({
  tdk: user.tdk, // 追加的tdk信息
  site: user.site,
  menuData: user.menuData,
  loading: loading.models.user,
  settings: {
    ...settings,
  }
}))(BasicLayout);
