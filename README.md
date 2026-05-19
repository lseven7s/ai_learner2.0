# AI智能学习助手 (ai-learning-helper)

## 快速开始

### 1. 克隆项目后，首先复制敏感配置模板

```bash
cp backend/src/main/resources/application-local.yml.template backend/src/main/resources/application-local.yml
```

然后编辑 `application-local.yml`，将占位值替换为你自己的真实密钥：

| 变量名 | 说明 |
|--------|------|
| `DB_PASSWORD` | MySQL 数据库密码 |
| `JWT_SECRET` | JWT 签名密钥（至少 256 位） |
| `MINIO_ACCESS_KEY` | MinIO 访问密钥 |
| `MINIO_SECRET_KEY` | MinIO 密钥 |
| `AI_API_KEY` | AI 大模型 API Key |

> ⚠️ `application-local.yml` 已加入 `.gitignore`，不会被提交到仓库。`application.yml` 中的 `${VARIABLE:default}` 语法会在 local 文件中查找对应变量值，未配置时使用冒号后的默认值。

### 2. 初始化数据库

```bash
mysql -u root -p < sql/init.sql
```

### 3. 启动后端（端口 8080）

```bash
cd backend
mvn spring-boot:run
```

### 4. 启动前端（端口 3000）

```bash
cd frontend
npm install
npm run dev
```

### 5. 访问应用

浏览器打开 http://localhost:3000

## 技术栈

- **前端**：React 18 + TypeScript + Vite + Ant Design + Zustand + Axios
- **后端**：Java 17 + SpringBoot 3 + MySQL 8 + MyBatis-Plus + Maven
- **认证**：JWT
- **定时任务**：Spring Scheduled
- **文件存储**：预留 MinIO
- **AI 对接**：预留大模型接口
