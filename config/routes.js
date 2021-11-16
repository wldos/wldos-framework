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
            path: '/user/register-result',
            component: './user/register-result',
          },
          {
            path: '/user/register',
            component: './user/register',
          },
          {
            component: '404',
          },
        ],
      },
      {
        path: '/space',
        component: '../layouts/SecurityLayout',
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
                path: '/admin/sys/app',
                component: './sys/app',
              },
              {
                path: '/admin/sys/res',
                component: './sys/res',
              },
              {
                path: '/admin/sys/role',
                component: './sys/role',
              },
              {
                path: '/admin/sys/com',
                component: './sys/com',
              },
              {
                path: '/admin/sys/domain',
                component: './sys/domain',
              },
              {
                path: '/admin/sys/arch',
                component: './sys/arch',
              },
              {
                path: '/admin/sys/org',
                component: './sys/org',
              },
              {
                path: '/admin/sys/user',
                component: './sys/user',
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
                path: '/admin/cms/category',
                component: './sys/category',
              },
              {
                path: '/admin/cms/tag',
                component: './sys/tag',
              },
              {
                path: '/admin/cms/post',
                routes: [
                  {
                    path: '/admin/cms/post/chapter',
                    component: './sys/article',
                  },
                  {
                    path: '/admin/cms/post/book',
                    component: './sys/book',
                  },
                ],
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
        ],
      },
      {
        path: '/',
        component: '../layouts/BasicLayout',
        routes: [
          {
            path: '/',
            component: './home/index',
          },
          {
            path: '/product/:contentType',
            component: './home/index',
          },
          {
            path: '/product/:contentType/category/:slugCategory',
            component: './home/productCategory',
          },
          {
            path: '/product/:contentType/tag/:slugTag',
            component: './home/productTag',
          },
          {
            path: '/archives/:contentType',
            component: './home/archivesCategory',
          },
          {
            path: '/archives/:contentType/category/:slugCategory',
            component: './home/archivesCategory',
          },
          {
            path: '/archives/:contentType/tag/:slugTag',
            component: './home/archivesTag',
          },
          {
            path: '/archives-author/:userId.html',
            component: './account/center/components/Articles'
          },
          {
            path: '/archives/:contentType/author/:userId.html',
            component: './account/center/components/Articles'
          },
          {
            path: '/search',
            component: './search',
          },
          {
            path: '/info/post/create',
            component: './book/create',
          },
          {
            path: '/product-:bookId.html',
            component: './book/detail',
          },
          {
            path: '/book/:contentType/:bookId.html',
            component: './book/read',
          },
          {
            path: '/archives-:id.html',
            component: './book/article',
          },
          {
            path: '/:slugPage',
            component: './book/page',
          },
          {
            path: '/account',
            routes: [
              {
                path: '/',
                redirect: '/account/center',
              },
              {
                path: '/account/center',
                component: './account/center',
              },
              {
                path: '/account/settings',
                component: './account/settings',
              },
            ],
          },
          {
            path: '/403',
            component: './exception/404'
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