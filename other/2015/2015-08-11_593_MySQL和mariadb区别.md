# MySQL和mariadb区别

2015-08-11 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/593/)

这两个数据库究竟有什么本质的区别，我看mariadb文件夹BIN中还是mysql\*.exe，除了MySQL会被ORACLE闭源外，而mariadb则开源，他俩之间到底还有什么本质区别没有？

MariaDB不仅仅是Mysql的一个替代品，它的主要目的是创新和提高Mysql的技术。  
下面有一篇写分析的不错的文章，可以参考一下：

MySQL之父Widenius先生离开了Sun之后，觉得依靠Sun/Oracle来发展MySQL，实在很不靠谱，于是决定另开分支，这个分支的名字叫做MariaDB。  
MariaDB跟MySQL在绝大多数方面是兼容的，对于开发者来说，几乎感觉不到任何不同。目前MariaDB是发展最快的MySQL分支版本，新版本发布速度已经超过了Oracle官方的MySQL版本。

MariaDB 是一个采用Aria存储引擎的MySQL分支版本，是由原来 MySQL 的作者Michael Widenius创办的公司所开发的免费开源的数据库服务器。\[1\]  
这个项目的更多的代码都改编于 MySQL 6.0，例如 “pool of threads”功能提供解决多数据连接问题。MariaDB 5.1.41 RC可以到这里下载，32位和64位已编译Linux版本，还包括源代码包。MariaDB基于GPL 2.0发布。

所以对于大部分的MySQL用户来说，从现在主流的MySQL转到MariaDB应该是没有什么难度的

LAMP架构盛极一时，这离不开MySQL的免费与易用，但是在Oracle收购了Sun之后，很多公司开始担忧MySQL的开源前景，而最近Oracle进一步闭源的举措更是让人难以安心，众多互联网公司纷纷开始寻求MySQL的替代方案。  
不得不提的是Apple的远见，在Oracle收购Sun之初就宣布迁移到PostgreSQL。但PostgreSQL的设计初衷就不同于MySQL，并不是使用MySQL的大部分互联网公司合适的解决方案。除了Apple，Google、Facebook、Twitter也大量使用了MySQL，纷纷发布了自己的MySQL分支/补丁集，并为不少公司所采用。同时，MariaDB、Percona等MySQL分支也渐渐步入大众的视野。

根据Wikipedia介绍，MariaDB是一个社区驱动的、采用XtraDb存储引擎的MySQL分支版本，由MySQL创始人Michael Widenius带领开发，遵循GPL v2.0协议开源。因为MySQL创始人的介入，MariaDB备受关注，Drupal、MediaWiki、phpMyAdmin、WordPress等众多应用都宣布支持MariaDB。

来自CSDN的一篇文章：
