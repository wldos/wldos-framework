import ProLayout from '@ant-design/pro-layout';
import React, {useEffect, useRef, useState} from 'react';
import {connect, history, Link, useIntl} from 'umi';
import {BackTop} from 'antd';
import RightContent from '@/components/GlobalHeader/RightContentAdmin';
import wldosFooterDom from '@/layouts/footAdmin';
import styles from '@/wldos.less';
import {
  FormOutlined,
  HomeOutlined,
  SmileOutlined,
  TableOutlined,
  UnorderedListOutlined
} from "@ant-design/icons";
import {querySiteSeo} from "@/services/user";

const iconMap = {
  home: <HomeOutlined/>,
  smile: <SmileOutlined/>,
  form: <FormOutlined/>,
  list: <UnorderedListOutlined/>,
  table: <TableOutlined/>,
};
const AdminLayout = (props) => {
  const {
    dispatch,
    children,
    location = {
      pathname: '/',
    },
    menuData,
    settings,
    loading,
  } = props;

  const [site, setSite] = useState({title: '', keywords: '', description: '', logo: '',});
  const [collapsed, setCollapsed] = useState(false);

  const menuHandle = (menus) =>
    menus.map((item) => ({
        ...item,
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
        type: 'user/fetchAdminMenu',
      });
    }
  }, []);

  useEffect(async () => {
    const res =  await querySiteSeo();

    if (res && res.data) {
      const {siteTitle, siteDescription, siteLogo} = res.data;

      setSite({title: `${siteTitle}_${siteDescription}`, logo: siteLogo});
    }
  }, []);

  const handleMenuCollapse = (payload) => {
    setCollapsed(payload);
  };

  const {formatMessage} = useIntl();
  return (
    <>
      <ProLayout
        className={styles.slideNavWldos}
        logo={site.logo}
        title={site.title || ''}
        formatMessage={formatMessage}
        menuDataRender={(md) => menuHandle(md && md.length>0 ? menuData.pushAll(md) : menuData)}menuData
        {...settings}
        menu={{loading, locale: false, defaultOpenAll: true, ignoreFlatMenu: true}}
        collapsed={collapsed}
        onCollapse={handleMenuCollapse}
        onMenuHeaderClick={() => history.push('/')}
        menuItemRender={(menuItemProps, defaultDom) => {
          if (
            menuItemProps.isUrl ||
            !menuItemProps.path ||
            location.pathname === menuItemProps.path
          ) {
            return defaultDom;
          }

          return <Link to={menuItemProps.path}>{defaultDom}</Link>;
        }}
        breadcrumbRender={(routers = []) => [
          {
            path: '/',
            breadcrumbName: formatMessage({
              id: 'menu.home',
            }),
          },
          ...routers,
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
          if (!site.logo) { return ''; }
          return lgo;
        }}

        footerRender={() => wldosFooterDom}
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
  menuData: user.adminMenu,
  loading: loading.models.user,
  settings: {
    ...settings,
    layout: "side",
    contentWidth: "Fluid",
    headerHeight: 48,
  }
}))(AdminLayout);
