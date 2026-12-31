# LAMP 服务器 open session 目录 Permission denied 错误一例

2015-08-25 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2122/)

今天在一个本地测试服务器上遇到了一次 `open(/var/lib/php/session/sess_........., O_RDWR) failed: Permission denied` 错误。这个错误是在登录 phpMyAdmin 的时候遇到的。

服务器运行的 <a href="http://cnzhx.net/blog/centos-7-mod_php-to-php-fpm/" rel="noopener noreferrer nofollow" target="_blank">Apache 2.4 + PHP-FPM</a>。本来这个测试服务器是能正常运行的。但是某次测试的时候将 PHP-FPM 的运行用户和组从默认的 apache:apache 改成了某个实际的 Linux 用户 luser:luser。原来是因为这个 luser 不具备默认的 session 存储目录 `/var/lib/php/session`（在 `/etc/php-fpm.d/*.conf` 中声明的目录）的写入权限。

这里 apache:apache 是 Apache 2.4 的默认用户和组。将 PHP-FPM 中的配置改回去并重起 PHP-FPM 就好了。
