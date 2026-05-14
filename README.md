# 弱口令检测工具



该项目基于 Node.js、Express 和 EJS 实现，通过表单接收用户名和密码，并使用简单规则判断密码是否存在弱口令风险。它主要用于学习 Web 表单处理、基础安全检测规则和页面展示，不定位为专业密码安全产品。

## 项目内容

本项目主要实现以下功能：

- 输入用户名和密码
- 检测密码长度是否过短
- 检测是否属于常见弱口令
- 检测是否为纯数字密码
- 检测是否为纯字母密码
- 检测是否包含连续数字
- 检测是否包含常见键盘连续字符
- 检测是否包含连续重复字符
- 检测密码是否与用户名过于相似
- 输出风险等级、风险分值、检测原因和修改建议

## 技术栈

- JavaScript
- Node.js
- Express
- EJS
- HTML
- CSS

## 项目结构

```text
weak-password-checker
├── app.js
├── package.json
├── routes
│   └── index.js
├── utils
│   └── passwordChecker.js
├── views
│   ├── index.ejs
│   ├── about.ejs
│   └── error.ejs
└── public
    └── stylesheets
        └── style.css
```

## 安装和运行

### 1. 克隆项目

```bash
git clone https://github.com/yourname/weak-password-checker.git
cd weak-password-checker
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动项目

```bash
npm start
```

开发时也可以使用：

```bash
npm run dev
```

### 4. 访问项目

浏览器访问：

```text
http://localhost:3000
```

## 使用方法

打开首页后，在表单中输入用户名和密码，然后点击“开始检测”。页面会显示密码的风险等级、风险分值、检测原因和简单建议。

示例：

```text
用户名：admin
密码：123456
```

可能得到的结果包括：

```text
风险等级：高风险
检测原因：密码属于常见弱口令；密码长度少于 8 位；密码只包含数字。
```

## 主要文件说明

### app.js

项目入口文件，负责配置 Express、静态资源、模板引擎和路由。

### routes/index.js

页面路由文件，负责显示首页、接收表单提交并返回检测结果。

### utils/passwordChecker.js

弱口令检测规则文件，负责判断密码是否存在常见风险。

### views/index.ejs

首页模板，包含输入表单和检测结果展示区域。

### public/stylesheets/style.css

页面样式文件。

## 项目定位

本项目是一个简单的 GitHub 练手项目，适合用于学习 Web 安全中的弱口令检测思路。

项目只使用基础规则进行判断，不能替代专业的密码安全评估工具。

## 可扩展方向

- 增加密码强度评分规则
- 增加自定义弱口令字典
- 增加批量检测功能
- 增加登录注册示例
- 增加密码修改建议
- 增加检测记录导出功能

## 项目说明

本项目的作者及单位：

```
项目名称：web-request-audit-tool
项目作者：Hong Deng, Chang Ding, Jianhui Qiu, Shengrui Gao, Zhiquan Liu
作者单位：暨南大学网络空间安全学院
```
