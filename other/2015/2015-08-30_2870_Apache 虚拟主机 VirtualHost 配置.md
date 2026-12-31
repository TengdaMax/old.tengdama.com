# Apache 虚拟主机 VirtualHost 配置

2015-08-30 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2870/)

**虚拟主机 (Virtual Host)** 是在同一台机器搭建属于不同域名或者基于不同 IP 的多个网站服务的技术. 可以为运行在同一物理机器上的各个网站指配不同的 IP 和端口, 也可让多个网站拥有不同的域名.  
  
Apache 是世界上使用最广的 Web 服务器, 从 1.1 版开始支持虚拟主机. 本文将讲解在不同服务器 (Redhat Enterprise Linux, Ubuntu Linux, Windows) 上使用 Apache 搭建虚拟主机来搭建多个网站.

### 主旨

本文旨在让读者知道如何在同一台机器上搭建多个网站, 并附带一些使用技巧. 以操作为主, 不会过多谈及原理.

### 目标

本文是写给拥有一定的服务器配置和管理技能, 工作中需要同时维护多个网站的网站主, 网站开发者和网络管理员. 如果你是互联网公司的配管工程师, 对计算机服务器原理和操作十分熟悉, 请忽视本文, 你不会在上面找到太多有价值的东西.  
  
以下是各操作系统的配置方法.

- <a href="http://www.neoease.com/apache-virtual-host#redhat" rel="noopener noreferrer nofollow" target="_blank">Redhat Enterprise Linux</a>
- <a href="http://www.neoease.com/apache-virtual-host#ubuntu" rel="noopener noreferrer nofollow" target="_blank">Ubuntu Linux</a>
- <a href="http://www.neoease.com/apache-virtual-host#windows" rel="noopener noreferrer nofollow" target="_blank">Windows</a>
- <a href="http://www.neoease.com/apache-virtual-host#macos" rel="noopener noreferrer nofollow" target="_blank">Mac OS</a>

### Redhat Enterprise Linux

Redhat Enterprise Linux (包括 CentOS Linux), 是使用最广的 Linux 服务器, 大量的网站应用都部署在其上.  
  
1. 打开文件 /etc/httpd/conf/httpd.conf, 搜索 VirtualHost example, 找到代码如下:

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code>#
# VirtualHost example:
# Almost any Apache directive may go into a VirtualHost container.
# The first VirtualHost section is used for requests without a known
# server name.
#
#&lt;VirtualHost *:80&gt;
#    ServerAdmin webmaster@dummy-host.example.com
#    DocumentRoot /www/docs/dummy-host.example.com
#    ServerName dummy-host.example.com
#    ErrorLog logs/dummy-host.example.com-error_log
#    CustomLog logs/dummy-host.example.com-access_log common
#&lt;/VirtualHost&gt;</code></pre></td>
</tr>
</tbody>
</table>

2\. 仿照例子, 添加一段代码来指定某一域名的网站.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code>#
# DocumentRoot 是网站文件存放的根目录
# ServerName 是网站域名, 需要跟 DNS 指向的域名一致
#
&lt;VirtualHost *:80&gt;
    ServerAdmin webmaster@dummy-host.example.com
    DocumentRoot /var/www/httpdocs/demo_neoease_com
    ServerName demo.neoease.com
    ErrorLog logs/demo.neoease.com-error.log
    CustomLog logs/demo.neoease.com-access.log common
&lt;/VirtualHost&gt;</code></pre></td>
</tr>
</tbody>
</table>

3\. 重启 httpd 服务, 执行以下语句.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code>service httpd restart</code></pre></td>
</tr>
</tbody>
</table>

### Ubuntu Linux

Ubuntu 在 Linux 各发行版中, 个人用户数量最多的. 很多人在本机和虚拟机中使用. 但 Ubuntu 和 Redhat 的 VirtualHost 设置方法不相同.  
  
1. 打开目录 /etc/apache2/sites-available/, 发现 default 和 default-ssl 两个文件, 其中 default 是 http 虚拟主机服务的配置文件, default-ssl 是配置 https 服务使用的. 可以复制一份 default 文件. 并修改配置文件名, 文件名必须与域名一致 (如: demo.neoease.com)  
  
2. 打开新建的配置文件, 修改 DocumentRoot, ServerName 和对应的配置目录. 例子如下:

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code>#
# DocumentRoot 是网站文件存放的根目录
# ServerName 是网站域名, 需要跟 DNS 指向的域名一致
#
&lt;VirtualHost *:80&gt;
    ServerAdmin webmaster@dummy-host.example.com
    DocumentRoot /var/www/httpdocs/demo_neoease_com
    ServerName demo.neoease.com
    ErrorLog ${APACHE_LOG_DIR}/demo.neoease.com-error.log
    CustomLog ${APACHE_LOG_DIR}/demo.neoease.com-access.log combined
&lt;/VirtualHost&gt;</code></pre></td>
</tr>
</tbody>
</table>

3\. 通过 a2ensite 激活虚拟主机配置

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code>sudo a2ensite demo.neoease.com</code></pre></td>
</tr>
</tbody>
</table>

4\. 打开目录 /etc/apache2/sites-enabled/, 你会发现所有激活的虚拟主机, 可以通过 a2dissite 进行注销

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code>sudo a2dissite demo.neoease.com</code></pre></td>
</tr>
</tbody>
</table>

5\. 重启 Apache 服务, 激活虚拟主机

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code>sudo /etc/init.d/apache2 restart</code></pre></td>
</tr>
</tbody>
</table>

### Windows

Windows 是市场占有率最高的 PC 操作系统, 也是很多人的开发环境. 其 VirtualHost 配置方法与 Linux 上有些差异, 以下方式适合原生 Apache, XAMPP 和 WAMP 套件.  
  
1. 打开目录 {Apache2 安装目录}\conf\extra\\ 找到 httpd-vhosts.conf 文件.  
  
2. 仿照例子, 添加一段代码来指定某一域名的网站.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code>#
# DocumentRoot 是网站文件存放的根目录
# ServerName 是网站域名, 需要跟 DNS 指向的域名一致
#
&lt;VirtualHost *:80&gt;
    ServerAdmin webmaster@dummy-host.example.com
    DocumentRoot &quot;D:/workspace/php/demo_neoease_com&quot;
    ServerName demo.neoease.com
    ErrorLog &quot;logs/demo.neoease.com-error.log&quot;
    CustomLog &quot;logs/demo.neoease.com-access.log&quot; common
&lt;/VirtualHost&gt;</code></pre></td>
</tr>
</tbody>
</table>

3\. 打开 httpd.conf 文件, 添加如下语句.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code># Virtual hosts
Include conf/extra/httpd-vhosts.conf</code></pre></td>
</tr>
</tbody>
</table>

4\. 重启 Apache 服务.

### Mac OS

近年苹果的雄起, 让 Mac 日催普及, 也成为很多开发人员的选择. 因为与 Linux 同源, 配置方法也相似.  
  
1. 打开文件 /private/etc/apache2/extra/httpd-vhosts.conf.  
  
2. 仿照例子, 添加一段代码来指定某一域名的网站.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code>#
# DocumentRoot 是网站文件存放的根目录
# ServerName 是网站域名, 需要跟 DNS 指向的域名一致
#
&lt;VirtualHost *:80&gt;
    ServerAdmin webmaster@dummy-host.example.com
    DocumentRoot &quot;/usr/docs/httpdocs/demo_neoease_com&quot;
    ServerName demo.neoease.com
    ErrorLog &quot;/private/var/log/apache2/demo.neoease.com-error_log&quot;
    CustomLog &quot;/private/var/log/apache2/demo.neoease.com-access_log&quot; common
&lt;/VirtualHost&gt;</code></pre></td>
</tr>
</tbody>
</table>

3\. 打开文件 /private/etc/apache2/httpd.conf, 搜索 Virtual hosts, 找到代码如下:

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code># Virtual hosts
#Include /private/etc/apache2/extra/httpd-vhosts.conf</code></pre></td>
</tr>
</tbody>
</table>

去掉前面的注释符号 `#`, 保存文件.  
  
4. 重启 apache 服务, 执行以下语句.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><pre class="text"><code>sudo apachectl restart</code></pre></td>
</tr>
</tbody>
</table>

### 总结

最近我在不同的几台服务器上搭建了一些网站服务, 这篇文章也算是我的个人笔记, 望日后可自用, 也希望对读者有用. 文中介绍了几个主流开发和部署环境上配置虚拟主机的方法, 其他 OS 大同小异.  
  
因为还有些朋友留言希望知道 Nginx 的配置方法, 作为补充内容, 我又写了《<a href="http://www.neoease.com/nginx-virtual-host/" rel="noopener noreferrer nofollow" target="_blank">Nginx 虚拟主机 VirtualHost 配置</a>》
