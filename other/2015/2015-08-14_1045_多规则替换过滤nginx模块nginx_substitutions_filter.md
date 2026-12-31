# 多规则替换过滤nginx模块nginx\_substitutions\_filter

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1045/)

本文介绍一个nginx第三方模块nginx_substitutions_filter，此模块作用是替换过滤响应主体，nginx也有一个类似 这样的原生模块，但有一个缺点，就是只能使用一条规则，而nginx_substitutions_filter则不限规则数量。

### 安装方法

``` text
cd /tmp
yum install subversion
svn checkout http://substitutions4nginx.googlecode.com/svn/trunk/ substitutions4nginx-read-only
```

在编译nginx时加上：

``` text
./configure --add-module=/tmp/substitutions4nginx-read-only
```

### 使用方法

有两条指令：subs_filter_types，subs_filter  
**subs_filter_types**  
语法： subs_filter_types mime-type \[mime-types\]  
默认：subs_filter_types text/html  
适用区域：http, server, location  
subs_filter_types是用来指令需要替换的文件类型，默认是text/html类型。此模块无法处理经过压缩的内容，虽然能与gzip filter模块兼容，但无法处理反向代理返回的内容。当需要处理反向代理的内容时，可以使用如下语句禁用压缩：

``` text
proxy_set_header Accept-Encoding "";
```

**subs_filter**  
语法;subs_filter 源字段串 目标字段串 \[gior\]  
默认:无  
适用区域：http, server, location  
subs_filter指令允许在nginx响应输出内容时替换源字段串（正则或固定）为目标字符串。第三个标志含意如下：  
g(默认): 替换所有匹配的字段串。  
i: 执行区分大小写的匹配。  
o: 仅替换首个匹配字符串。  
r: 使用正则替换模式，默认是固定模式。  
模块官网：<a href="http://code.google.com/p/substitutions4nginx/" rel="noopener noreferrer nofollow" target="_blank">http://code.google.com/p/substitutions4nginx/</a>
