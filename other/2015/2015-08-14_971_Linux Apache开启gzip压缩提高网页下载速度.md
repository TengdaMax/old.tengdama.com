# Linux Apache开启gzip压缩提高网页下载速度

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/971/)

为了提高网页浏览速度，我们可以在服务器的apache开启gzip压缩功能，这样压缩使网页更小，自然下载需要的时间就更少了，用户体验更佳。下面来介绍如何开启这个功能。  
1、首先得确认apache是否已经加载了mod_deflate模块。

``` text
httpd -M
```

2、编译配置文件httpd.conf，增加支持gzip的文件类型，如下：

``` text
<Location />
AddOutputFilterByType DEFLATE text/plain
AddOutputFilterByType DEFLATE text/css
AddOutputFilterByType DEFLATE application/xml
AddOutputFilterByType DEFLATE application/rss+xml
AddOutputFilterByType DEFLATE application/atom_xml
AddOutputFilterByType DEFLATE application/x-javascript
AddOutputFilterByType DEFLATE application/x-httpd-php
AddOutputFilterByType DEFLATE text/html
</Location>
```

3、重启httpd。

``` text
service httpd restart
```

4，检验是否已经开启成功。  
可以到站长工具http://tool.chinaz.com/Gzips/输入网站的任一网址来测试。
