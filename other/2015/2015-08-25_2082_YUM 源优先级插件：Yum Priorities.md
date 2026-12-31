# YUM 源优先级插件：Yum Priorities

2015-08-25 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2082/)

Linux 发行版比较多，同时还有很多个人或组织维护了某些特定用途的安装/升级源。**Yum Priorities** 插件可以用来强制保护源。它通过给各个源设定不同的优先级，使得系统管理员可以将某些源（比如 Linux 发行版的官方源）设定为最高优先级，从而保证系统的稳定性（同时也可能无法更新到其它源上提供的软件最新版本）。

## 安装 Yum Priorities

1.  在控制台运行 Yum Priorities 安装指令

    ``` text
     yum install yum-priorities
    ```

## 配置使用 Yum Priorities

1.  使用熟悉的文本编辑器（如 vim）打开 Yum Priorities 配置文件 `/etc/yum/pluginconf.d/priorities.conf`

    ``` text
    vim /etc/yum/pluginconf.d/priorities.conf
    ```

    1.  确保配置文件中包含下面的行

        ``` text
        [main]
        enabled=1
        ```

    2.  保存并关闭该文件

2.  打开 CentOS base 源配置文件 `/etc/yum.repos.d/CentOS-Base.repo`
    1.  将下面的文本分别添加到 Base, Updates, Addons, 和 Extras 这几个源记录的后面\*

        ``` text
        priority=1
        ```

    2.  将下面的文本添加到 CentOSPlus 源记录的后面\*

        ``` text
        priority=2
        ```

\* 源记录（repository entry）是由 `[` 和 `]` 括起来的源名称。例如，Base 源记录就标记为 `[base]` 。  
\*\* 优先级由 1 ~ 99 的 99 个数表示，1 的优先级最高。优先级小的源即使有某软件的较新版本，如果优先级高的源中没有，在启用该插件的情况下，系统也无法安装/升级到该较新版本。图形界面的 YUM 工具一般默认就已经包含了优先级插件。  
\*\*\* 要禁用 YUM 优先级功能，只需要在（1.A.） `/etc/yum/pluginconf.d/priorities.conf` 中将 `enable=1` 改为 `enable=0` 即可。不建议！
