# Linode VPS 上 CentOS 7 中改 LAMP 执行方式为 PHP-FPM

2015-08-25 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2124/)

<a href="http://cnzhx.net/blog/centos-7-released/" rel="noopener noreferrer nofollow" target="_blank">CentOS 7</a> 已经发布，并且采用 <a href="http://cnzhx.net/blog/apache-http-server-2-4-release/" rel="noopener noreferrer nofollow" target="_blank">Apache 2.4</a> 作为默认的 Apache 组件。听说 Apache 2.4 的 Event 模式很不错，而且配套的 mod_proxy_fcgi 与 PHP 已经原生支持的 PHP-FPM 配合默契且性能很好，再加上 Google 的 <a href="https://developers.google.com/speed/spdy/mod_spdy/" rel="noopener noreferrer nofollow" target="_blank">mod_spdy</a> 需要运行在 thread safe 的环境下，改用 CentOS 7 + Apache 2.4 + <a href="http://cnzhx.net/blog/mysql-migrate-to-mariadb/" rel="noopener noreferrer nofollow" target="_blank">MariaDB</a> + PHP + PHP-FPM 似乎就成为顺理成章的事情了。因为 phpMyAdmin 匹配 PHP-FPM 的配置与一般的虚拟主机稍稍不同，一并写上。

因为是在现成的 <a href="http://cnzhx.net/blog/centos-rhel-install-lamp-phpmyadmin/" rel="noopener noreferrer nofollow" target="_blank">CentOS 7 + PHP + MariaDB + phpMyAdmin 的 LAMP 服务器</a>上 将使用 mod_php 的 Apache MPM prefork 模式改为使用 PHP-FPM 的 MPM event 模式，故而直接从安装 PHP-FPM 开始，然后设置 PHP-FPM 的 pool 配置文件，最后修改 Apache 的虚拟主机配置文件和设置 MPM event 运行参数。
