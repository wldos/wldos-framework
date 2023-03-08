<p align="center">
 <img alt="WLDOS" src="https://www.wldos.com/store/wldos.svg" width="120" height="120" style="margin-bottom: 10px; background: deepskyblue; border-radius: 60px; ">
</p>
<h3 align="center" style="margin:30px 0 30px;font-weight:bold;font-size:30px;">云应用支撑平台 - 云物互联驱动</h3>
<h5 align="center" style="margin:30px 0 30px;font-size:20px;">让专业更有价值，聚焦、开放、管控你的应用生态</h5>
<p align="center">
 <a href="https://wldos.com/" target="__blank"><img alt="WLDOS-V1.9" src="https://img.shields.io/badge/WLDOS-V1.9-deepskyblue.svg"></a>
 <a href="https://spring.io/projects/spring-boot#learn" target="__blank"><img alt="SpringBoot-2.7" src="https://img.shields.io/badge/SpringBoot-2.7-bluegreen.svg"></a>
 <a href="https://gitee.com/wldos/wldos/stargazers" target="__blank"><img alt="star" src="https://gitee.com/wldos/wldos/badge/star.svg?theme=dark"></a>
 <a href="https://gitee.com/wldos/wldos/members" target="__blank"><img alt="fork" src="https://gitee.com/wldos/wldos/badge/fork.svg?theme=dark"></a>
</p>    

### 项目介绍

元宇宙融合虚拟与现实的理念与作者所想不谋而合，WLDOS（音：汉['wou'da'si]，World Operating System）为了这种目标孵化，是可以平台化和边缘化的云物互联支撑系统，面向社区开源、线上服务和业态孵化而生。<br/>  
WLDOS®寓意：面向世界的系统，面向未来的系统，我的系统。<br/>

解决痛点：想利用网络化拓展业务，对如何拓展业务有困惑，需要一个可落地的软件搭建平台，同时不需要昂贵的容器化基础设施。

**适合个人建站、企业建站、搭建业务中台的基础、研发平台，适合技术在起步阶段或想在云物互联领域开发项目的团队。**


如果您觉得有前景，请<a href="https://gitee.com/wldos/wldos" style="color: red">star</a>我们!

#### 技术交流

QQ 群：830355512   
公众号：wldos

![公众号：wldos](https://gitee.com/wldos/wldos/raw/master/wldos.jpg)

演示地址：<a href="http://www.wldos.com/user/login?redirect=http%3A%2F%2Fwldos.com%2Fadmin%2Fres%2Fapp">点击前往</a>（官网即演示环境）

### 技术说明
**语言：** Java8、ReactJs17。  
**框架：** springboot2.7.8（理论支持Java17）。  
**ORM：** spring-data-jdbc2.4.7，spring-data是介于spring-data-jpa与jdbc之间的一个友好框架，兼有二者优点，连接池采用boot自带hikari。  
**前端：** ReactJs17，AntD ProV4.5。  
**中间件：** tomcat9（支持换成其他），apache2或nginx。  
**辅助：** 自带cache、自带JWT、自带文件服务。  
**兼容性：** 后端jdk1.8，前端IE11+、Google Chrome、Edge等。

**应用架构：** 前后端分离，前端ReactJs，后端springMVC(2.0推出webflux架构版)，JWT认证，无状态，原生兼容springCloud，支持融入serviceMesh。

**1.0核心功能：** 系统管理（应用、资源、权限、用户、组织、租户、多域、分类），内容管理，信息发布，内容创作、内容付费（在线付费、在线交付）。

**2.0规划功能：** 服务集成与开放能力、插件扩展管理能力、类serviceMesh Ad-hoc架构支撑能力。

**3.0规划功能：** 软件工厂、云物互联支撑能力、智能建模与机器人系统。

### 功能模块

WLDOS是个软件家族，目前由开发框架、支撑平台和内容付费三大板块构成，其中框架和支撑平台是通用支撑，内容付费是基于通用支撑展开的最佳实践。<br/>  
输出两个项目：WLDOS云应用支撑平台（管理端）和WLDOS内容付费系统（业务端）：
![WLDOS支撑平台](https://gitee.com/wldos/wldos/raw/master/zone/dev/wldos.jpeg)
![WLDOS内容付费](https://gitee.com/wldos/wldos/raw/master/zone/dev/KPayCMS.jpeg)

### 安装教程

#### 启动后端：
1. 后端工程下载到本地，用idea打开项目。<br/>
2. 安装mysql数据库脚本，生成数据库。 <br/>
   数据库脚本在wldos-web/db下，mysql5.7，数据库用户名、密码见wldos-web/resources/application-dev.properties。 <br/><br/>

3. 设置文件存储位置。  <br/>
   默认E:\\Temp，如要修改，在wldos-platform下找properties中相应选项配置  
   把zone目录下的store.rar(图片压缩包较大，去qq群830355512文件里下载)解压到设置的文件存储位置，store为指定存储位置下的一级目录，里面有演示数据对应的图片，如果不设置相关图片显示404。<br/><br/>
4. 项目更新maven库。服务器端口号默认8080。<br/><br/>
5. 安装项目；  <br/>
   mvn clean install -pl com.wldos:wldos-web -am -DskipTests  <br/><br/>
   启动项目：    
   mvn -pl com.wldos:wldos-web spring-boot:run。<br/><br/>

#### 启动前端： <br/>
1.下载前端项目到本地后，打开项目，执行tyarn安装依赖js库（具体安装过程见下面的前端安装）。<br/>
2.执行npm start启动前端项目。前端访问路径：http://localhost:8000  <br/>
3.登录。超级管理员admin，密码同名称。

## 使用说明
静态文件需要跨过路由访问的，需要放在public目录下，会编译到dist根目录下，或者到生产环境直接放在dist下，适用于logo、icon、网站鉴权文件、自定义页面等。

1. 浏览器访问localhost:8000,用户名、密码都是admin,注意浏览器要使用谷歌浏览器、IE11可能有卡顿。
2.  点击左侧管理菜单，使用系统管理功能。
3.  登陆使用JWT认证。

## 前端安装

Install `node_modules`:

```bash
tyarn install
```

or

```bash
tyarn
```
## 添加一个组件到生产依赖
```bash
tyarn add react-loadable --save
```

## 提供的脚本

Ant Design Pro provides some useful script to help you quick start and build with web project, code style check and test.

Scripts provided in `package.json`. It's safe to modify or add additional script:

### 启动项目

```bash
npm start
```

### Build project

```bash
npm run build
```

### Check code style

```bash
npm run lint
```

You can also use script to auto fix some lint error:

```bash
npm run lint:fix
```

### Test code

```bash
npm test
```

### 开源协议与商用许可

WLDOS平台已申请软件著作权证书，开放出的源代码以及软件可以商用(无需魔改^0^)，与商业版代码完全一致。   
商业合作qq：306991142。

官网：https://www.wldos.com
