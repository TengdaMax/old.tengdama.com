# Apache tomcat JRE安装配置

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1010/)

tomcat处理静态不如Apache,所以我们使用jk_mod模块达到apache处理静态内容，tomcat处理jsp文件的目的。

### 安装JRE

到<a href="http://www.oracle.com/technetwork/java/javase/downloads/index.html" rel="noopener noreferrer nofollow" target="_blank">http://www.oracle.com</a>下载JRE软件。

``` text
wget http://download.oracle.com/otn-pub/java/jdk/7u2-b13/jre-7u2-linux-i586.tar.gz
tar xzf jre-7u2-linux-i586.tar.gz
mv jre1.7.0_02/ /usr/local/jre
```

### tomcat安装

到http://tomcat.apache.org/下载tomcat

``` text
wget http://labs.renren.com/apache-mirror/tomcat/tomcat-7/v7.0.23/bin/apache-tomcat-7.0.23.tar.gz
tar xzf apache-tomcat-7.0.23.tar.gz
mv apache-tomcat-7.0.23 /usr/local/tomcat
```

### 设置环境变量

``` text
vi /etc/profile
```

在文件末尾增加：

``` text
export JRE_HOME=/usr/local/jre
```

执行source命令使生效

``` text
source /etc/profile
```

### tomcat根目录设置

1.打开tomcat安装目录下面conf目录下的server.xml文件。  
2.找到如下文字：

``` text
<Host name="localhost" appBase="webapps"
       unpackWARs="true" autoDeploy="true">
```

3.在上面找到的文字后面添加如下内容

``` text
<Context path="" docBase="/usr/local/apache/htadocs" debug="0" reloadable="true" />
```

/usr/local/apache/htadocs即为根目录地址。

### 安装apache

``` text
wget http://mirror.bit.edu.cn/apache//httpd/httpd-2.2.22.tar.gz
tar xzf httpd-2.2.22.tar.gz
cd httpd-2.2.22
./configure --prefix=/usr/local/apache
make && make install
```

### 安装jk_mod模块

``` text
wget http://www.apache.org/dist/tomcat/tomcat-connectors/jk/tomcat-connectors-1.2.33-src.tar.gz
tar xzf tomcat-connectors-1.2.33-src.tar.gz
cd tomcat-connectors-1.2.33-src/native
./configure --with-apxs=/usr/local/apache/bin/apxs
make && make install
```

### apache与tomcat连接配置

配置与tomcat连接主要有三个文件:  
httpd.conf,workers.properties,uriworkermap.properties  
1、httpd.conf

``` text
# 加载 mod_jk 模块
LoadModule jk_module modules/mod_jk.so
#
# 配置mod_jk模块
#
<IfModule jk_module>
JkWorkersFile conf/workers.properties
JkMountFile conf/uriworkermap.properties
JkLogFile logs/mod_jk.log
JkLogLevel warn
</IfModule>
```

2、workers.properties

``` text
#定义两个可用的worker wlb和jkstatus
worker.list=wlb,jkstatus

#定义一个物理为ajp13w，类型ajp13(可以定义多个用作负载均衡)
worker.ajp13w.type=ajp13
worker.ajp13w.host=localhost
worker.ajp13w.port=8009

#定义一个逻辑worker wlb，类型为lb，用来管理物理worker ajp13w
worker.wlb.type=lb
worker.wlb.balance_workers=ajp13w

#定义一个类型为status的worker jkstatus,用来监控 JK 本身
worker.jkstatus.type=status
```

3、uriworkermap.properties

``` text
#这文件作用是指定哪些url由worker wlb处理，哪些文件不允许wlb处理。
/*=wlb
/status=jkstatus
/examples/*=wlb
!/*.jpg=wlb
!/*.png=wlb
!/*.css=wlb
!/*.js=wlb
!/*.htm=wlb
!/*.html=wlb

#/jkstatus由worker status处理,静态的由apache处理，剩下的由wlb处理。
```

### 启动程序

``` text
/usr/local/apache/bin/apachectl -k start
/usr/local/tomcat/bin/startup.sh
```
