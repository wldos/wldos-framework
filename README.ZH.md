# wldos-framework

WLDOS 开发框架（`com.wldos:wldos-framework`）。

## 重要说明

**本仓库为社区占位与文档入口，不包含框架业务源码。**

框架实现已发布至 **[Maven 中央仓库](https://central.sonatype.com/)**，请通过 Maven/Gradle 依赖使用，版本与 [wldos 主仓库](https://gitee.com/wldos/wldos) 父 POM 中的 `${wldos.version}` 保持一致（当前系列示例：`3.0.6.0`）。

| 用途 | 仓库 / 渠道 |
|------|-------------|
| 框架 API 与运行时 | Maven Central：`com.wldos:wldos-framework` |
| 社区支撑平台 | [wldos `master`](https://gitee.com/wldos/wldos)（不含随仓 framework 源码） |
| 社区 CMS 生态 | [wldos-cms `master`](https://gitee.com/wldos/wldos-cms) |
| 本页 | 说明、版本公告、Issue 讨论入口 |

请勿将本仓库中的内容与中央仓库制品混为「两套官方实现」；**以中央仓库已签名发布的 JAR 为唯一运行时来源**。

## Maven 依赖

```xml
<dependency>
    <groupId>com.wldos</groupId>
    <artifactId>wldos-framework</artifactId>
    <version>${wldos.version}</version>
</dependency>