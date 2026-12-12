

# wldos-framework

WLDOS development framework (`com.wldos:wldos-framework`).

## Important

**This repository is a community placeholder and documentation hub. It does not ship framework source code.**

The implementation is published to **[Maven Central](https://central.sonatype.com/)**. Add it as a Maven/Gradle dependency. Align the version with `${wldos.version}` in the [main wldos project](https://github.com/wldos/wldos) parent POM (current line example: `3.0.6.0`).

| Purpose | Repository / channel |
|---------|----------------------|
| Framework API & runtime | Maven Central: `com.wldos:wldos-framework` |
| Community support platform | [wldos `master`](https://gitee.com/wldos/wldos) (no in-repo framework module) |
| Community CMS ecosystem | [wldos-cms `master`](https://gitee.com/wldos/wldos-cms) |
| This repo | Docs, release notes, issues |

Do not treat this git tree as a second source of truth for the library. **Use the JARs published on Maven Central.**

## Maven

```xml
<dependency>
    <groupId>com.wldos</groupId>
    <artifactId>wldos-framework</artifactId>
    <version>${wldos.version}</version>
</dependency>