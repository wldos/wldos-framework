import request from '@/utils/request';
import pathRegexp from "path-to-regexp";
import { Route } from '@/models/connect';
import config from '@/utils/config';

const { prefix } = config;

let extraRoutes = [Route];

const updateRouteAuthority = (path = '', routeData =  [Route], sAuth = [''] || '' || undefined) => {
    if(routeData && Array.isArray(routeData)){
        routeData.forEach(route => {
            if(route.path){
                if((route.path === '/') || (pathRegexp(`${route.path}/(.*)`).test(`${path}/`))){
                    if (route.path === path && sAuth) {
                        route.authority = sAuth;
                    }

                    if (route.routes) {
                        updateRouteAuthority(path, route.routes, sAuth);
                    }
                }
            }
        });
    }
};

const patchEachRoute = (serverRoute = [Route], routes = [])=>{
    if(serverRoute && Array.isArray(serverRoute)){
        serverRoute.forEach(eRoute => {
            // updateRouteAuthority(`${eRoute.path}`, routes, eRoute.authority);
            if(eRoute.children){
                patchEachRoute(eRoute.children, routes)

            }
        });
    }
};

export function patchRoutes(routes = []) {
    if(extraRoutes){
        patchEachRoute(extraRoutes, routes);
    }
}

export function render(oldRender) {
  console.log('render app.js', oldRender);
    request(`/${prefix}/account/get_route`)
        .then(res=>res.data.json())
        .then(res => {
            if(res.code === 0){
                extraRoutes = res.data;
            }

            oldRender();
        })
}