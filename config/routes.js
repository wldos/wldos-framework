const routes = [
  {
    path: '/',
    component: '../layouts/BlankLayout',
    routes: [
      {
        path: '/user',
        component: '../layouts/UserLayout',
        routes: [
          {
            path: '/user/login',
            component: './User/login',
          },
          {
            path: '/user',
            redirect: '/user/login',
          },
          {
            path: '/user/auth/:authType',
            component: './user/login/authcode',
          },
          {
            path: '/user/auth/login/:authType',
            component: './user/login/auth2'
          },
          {
            //   name: 'register-result',
            //   icon: 'smile',
            path: '/user/register-result',
            component: './user/register-result',
          },
          {
            path: '/user/register',
            component: './user/register',
          },
          {
            path: '/user/active/verify=:verify',
            component: './user/active'
          },
          {
            path: '/user/forget',
            component: './user/forget',
          },
          {
            component: '404',
          },
        ],
      },
      { // 工作台，必须登录
        path: '/space',
        component: '../layouts/SecurityLayout',
        // Routes: ['src/pages/Authorized'],
        routes: [
          {
            path: '/space/book',
            component: './book',
          },
          {
            path: '/space/book/:bookId',
            component: './book',
          },
          {
            path: '/space/book/:bookId/chapter/:chapterId',
            component: './book',
          },
          {
            component: '404',
          },
        ],
      },
      {
        path: '/admin',
        component: '../layouts/AdminLayout',
        routes: [
          {
            path: '/admin',
            redirect: '/admin/dashboard',
          },
          {
            path: '/admin/dashboard',
            component: './dashboard/monitor',
          },
          {
            path: '/admin/sys',
            routes: [
              {
                path: '/admin/sys',
                redirect: '/admin/dashboard',
              },
              {
                path: '/admin/sys/options',
                component: './sys/config',
              },
              {
                path: '/admin/sys/reg',
                component: './sys/reg',
              },
              {
                path: '/admin/sys/oauth',
                component: './sys/oauth'
              },
            ],
          },
          {
            path: '/admin/res',
            routes: [
              {
                path: '/admin/res/app',
                component: './sys/app',
              },
              {
                path: '/admin/res/res',
                component: './sys/res',
              },
              {
                path: '/admin/res/front',
                component: './sys/res/FrontMenu',
              },
            ]
          },
          {
            path: '/admin/auth',
            routes: [
              {
                path: '/admin/auth/role',
                component: './sys/role',
              },
            ]
          },
          {
            path: '/admin/organ',
            routes: [
              {
                path: '/admin/organ/com',
                component: './sys/com',
              },
              {
                path: '/admin/organ/arch',
                component: './sys/arch',
              },
              {
                path: '/admin/organ/org',
                component: './sys/org',
              },
              {
                path: '/admin/organ/user',
                component: './sys/user',
              },
            ]
          },
          {
            path: '/admin/dom',
            routes: [
              {
                path: '/admin/dom/category',
                component: './sys/category',
              },
              {
                path: '/admin/dom/tag',
                component: './sys/tag',
              },
              {
                path: '/admin/dom/domain',
                component: './sys/domain',
              },
            ],
          },
          {
            path: '/admin/book',
            routes: [
              {
                path: '/admin/book/model',
                component: './sys/category',
              },
              {
                path: '/admin/book/lib',
                component: './sys/category',
              },
              {
                path: '/admin/book/sale',
                component: './sys/category',
              },
              {
                path: '/admin/book/audit',
                component: './sys/category',
              },
            ],
          },
          {
            path: '/admin/info',
            routes: [
              {
                path: '/admin/info/class',
                component: './sys/category',
              },
              {
                path: '/admin/info/flow',
                component: './sys/category',
              },
              {
                path: '/admin/info/order',
                component: './sys/category',
              },
              {
                path: '/admin/info/audit',
                component: './sys/category',
              },
            ],
          },
          {
            path: '/admin/cms',
            routes: [
              {
                path: '/admin/cms/pub',
                routes: [
                  {
                    path: '/admin/cms/pub/chapter',
                    component: './sys/article',
                  },
                  {
                    path: '/admin/cms/pub/book',
                    component: './sys/book',
                  },
                  {
                    path: '/admin/cms/pub/info',
                    component: './sys/info',
                  },
                ],
              },
              {
                path: '/admin/cms/comment',
                component: './sys/comment',
              },
              {
                path: '/admin/cms/media',
                component: './sys/category',
              },
              {
                path: '/admin/cms/page',
                component: './sys/category',
              },
              {
                path: '/admin/cms/talk',
                component: './sys/category',
              },
              {
                path: '/admin/cms/appear',
                component: './sys/category',
              },
              {
                path: '/admin/cms/plugin',
                component: './sys/category',
              },
              {
                path: '/admin/cms/set',
                component: './sys/category',
              },
            ],
          },
          {
            component: '404',
          },
        ],
      },
      {
        path: '/',
        component: '../layouts/BasicLayout',
        routes: [
          {
            path: '/index.html',
            redirect: '/',
          },
          {
            path: '/index.htm',
            redirect: '/',
          },
          {
            path: '/',
            component: './home/index',
          },
          {
            path: '/page/:page',
            component: './home/index',
          },
          {
            path: '/product/:industryType',
            component: './home/productCategory',
          },
          { // 因模糊匹配路由涉及前后两端的路由处理，过于复杂，故采用大类+小类的模式确定分类路由，以下以industryType为大类，slug为小类，小类之上的所有父级类别在url中不体现，仅体现在面包屑中
            path: '/product/:industryType/category/:slugCategory',
            component: './home/productCategory',
          },
          {
            path: '/product/:industryType/tag/:slugTag',
            component: './home/productTag',
          },
          {
            path: '/archives/:industryType',
            component: './home/archivesCategory',
          },
          {
            path: '/archives/:industryType/page/:page',
            component: './home/archivesCategory',
          },
          {
            path: '/archives/:industryType/category/:slugCategory',
            component: './home/archivesCategory',
          },
          {
            path: '/archives/:industryType/category/:slugCategory/page/:page',
            component: './home/archivesCategory',
          },
          {
            path: '/archives/:industryType/tag/:slugTag',
            component: './home/archivesTag',
          },
          {
            path: '/archives/:industryType/tag/:slugTag/page/:page',
            component: './home/archivesTag',
          },
          {
            path: '/archives-author/:userId.html',
            component: './account/center/components/Articles'
          },
          {
            path: '/archives/:industryType/author/:userId.html',
            component: './account/center/components/Articles'
          },
          {
            path: '/info/:industryType/category/:slugCategory',
            component: './home/infoCategory',
          },
          {
            path: '/info/:industryType/category/:slugCategory/page/:page',
            component: './home/infoCategory',
          },
          {
            path: '/info/:industryType/tag/:slugTag',
            component: './home/infoTag',
          },
          {
            path: '/info/:industryType/tag/:slugTag/page/:page',
            component: './home/infoTag',
          },
          {
            path: '/info-author/:userId.html',
            component: './account/center/components/InfoAuthor'
          },
          {
            path: '/info/:industryType/author/:userId.html',
            component: './account/center/components/InfoAuthor'
          },
          {
            path: '/search',
            component: './search',
          },
          {
            path: '/info/pub/create',
            component: './book/create',
          },
          {
            path: '/product-:bookId.html',
            component: './book/detail',
          },
          {
            path: '/book/:industryType/:bookId.html',
            component: './book/read',
          },
          {
            path: '/info-:infoId.html',
            component: './book/detail/info',
          },
          {
            path: '/archives-:id.html',
            component: './book/article',
          },
          {
            path: '/page-:slugPage',
            component: './book/page',
          },
          {
            //name: 'account',
            //icon: 'user',
            path: '/account',
            routes: [
              {
                path: '/',
                redirect: '/account/center',
              },
              {
                //name: 'center',
                //icon: 'smile',
                path: '/account/center',
                component: './account/center',
              },
              {
                //name: 'settings',
                //icon: 'smile',
                path: '/account/settings',
                component: './account/settings',
              },
            ],
          },
          {
            component: '404',
          },
        ],
      },
    ],
  },
];

export default routes;