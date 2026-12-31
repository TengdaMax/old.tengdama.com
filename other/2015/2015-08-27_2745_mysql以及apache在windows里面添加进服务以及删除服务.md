# mysql以及apache在windows里面添加进服务以及删除服务

2015-08-27 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2745/)

**MYSQL**

mysql **删除**服务 如果已经把mysql加入环境变量就可以直接在

cmd输入 mysqld --remove 【mysql服务名称（可选）】就删除mysql服务

例如：mysqld. --remove 默认卸载Mysql这个服务

mysqld --remove Mysql45 卸载Mysql45这个服务名称

如果没有加入进服务，那么就cmd 直接把 mysql bin目录拖到cmd控制器

然后执行 mysqld --remove 【mysql服务名称（可选）】（同上）

mysql 安装服务 如果已经把mysql加入环境变量就可以直接在

cmd输入 mysqld --install 【mysql服务名称（可选）】就安装一个mysql服务

例如：mysqld--install 默认安装Mysql这个服务

mysqld.exe--install Mysql45 安装Mysql45这个服务名称

如果没有加入进服务，那么就cmd 直接把 mysql bin目录拖到cmd控制器

然后执行 mysqld --install 【mysql服务名称（可选）】就安装一个mysql服务（同上）

**APACHE**

安装Service  
1）运行  
2）键入命令：cmd  
3）(如果没有配置环境变量的话)进入Apache安装目录下的bin目录：cd C:\Program Files\Apache Software Foundation\Apache2.2\bin  
4）键入命令：httpd.exe -k install -n apache2.2（指定服务名称）  
结果显示：  
Installing the apache2.2 servece  
The apache2.2 service is successfully installed.  
删除Service  
修改4）键入命令：httpd.exe -k uninstall -n apache2.2  
结果显示：  
Removing the apache2.2 service  
The apache2.2 service has been removed successfully.  
启动Service  
键入命令：net start apache2.2  
结果显示：  
apache2.2 服务正在启动。  
apache2.2 服务已经启动成功。  
关闭Service  
键入命令：net stop apache2.2  
结果显示：  
apache2.2 服务正在停止。  
apache2.2 服务已经成功停止。
