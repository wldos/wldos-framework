import ProLayout from '@ant-design/pro-layout';
import React, {useEffect, useRef, useState} from 'react';
import {connect, history, Link, useIntl} from 'umi';
import {BackTop} from 'antd';
import RightContent from '@/components/GlobalHeader/RightContent';
import WldosFooterDom from '@/layouts/foot';
import styles from '@/wldos.less';
import {
  FormOutlined,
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
};

const BasicLayout = (props) => {
  const {
    dispatch,
    children,
    location = {
      pathname: '/',
    },
    menuData,
    tdk,
    site,
    loading,
    settings,
  } = props;
  const [seo, setSeo] = useState({title: '', keywords: '', description: '', logo: '', crumbs: []});
  const [collapsed, setCollapsed] = useState(false);

  const menuHandle = (menus) =>
    menus.map((item) => ({
      ...item,
      name: item.children && item.name ? <Link to={item.path}>{item.name}</Link> : item.name, // 解决非叶子节点不渲染菜单链接的问题
      icon: item.icon && iconMap[item.icon],
      children: item.children && menuHandle(item.children),
    }));

  const menuDataRef = useRef([]);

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

  useEffect(() => {
    if (site) {

      const {siteName, siteTitle, siteKeyword, siteDescription, siteLogo} = site;
      const pageDesc = siteTitle ? ` - ${siteName}` : '';
      const isHome = location.pathname === getHome();

      setSeo({
        // eslint-disable-next-line no-nested-ternary
        title: isHome ? (siteTitle?? '') : (tdk.title ? `${tdk.title}${pageDesc}` : ''),
        keywords: isHome ? siteKeyword : tdk.keywords || siteKeyword,
        description: siteKeyword ? siteDescription : tdk.description || siteDescription,
        logo: siteLogo,
        crumbs: tdk.crumbs || [],
      });
    }

    document?.getElementById('root').scrollIntoView(true);
  }, [tdk]);

  const handleMenuCollapse = (payload) => {
    setCollapsed(payload);
  };

  const {formatMessage} = useIntl();  

  const wldosHeader = (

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

        menuDataRender={(md) => menuHandle(md && md.length>0 ? menuData.pushAll(md) : menuData)}menuData
        {...settings}
        menu={loading}
        collapsed={collapsed}
        onCollapse={handleMenuCollapse}
        onMenuHeaderClick={() => history.push('/')}
        title={seo.title}
        pageTitleRender = {(titleProps) => {
          return titleProps.title;
        }}
        menuItemRender={(menuItemProps, defaultDom) => {
          if (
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
          {
            path: '/',
            breadcrumbName: formatMessage({
              id: 'menu.home',
            }),
          },
          ...seo.crumbs,
        ]}
        /* eslint-disable-next-line no-unused-vars */
        itemRender={(route, params, routes, paths) => {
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

        footerRender={() => <WldosFooterDom/>}
        rightContentRender={() => <RightContent/>}
        postMenuData={(menu) => {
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
  tdk: user.tdk,
  site: user.site,
  menuData: user.menuData,
  loading: loading.models.user,
  settings: {
    ...settings,
  }
}))(BasicLayout);
