# CALENDAR OS

**WORKS DIGITAL / Business & System Design**

A calendar and operations management application developed as part of the Works Digital project.

## 1. Overview

CALENDAR OS is a web-based calendar management application designed to provide a centralized view of schedules and operational information.

本プロジェクトでは、複数のカレンダー情報や業務情報を統合的に管理できるアプリケーションの開発を目指しています。

現在は、基本的な画面構成とユーザーインターフェースの開発を進めています。

## 2. Current Features

現在実装されている機能：

- Dashboard
- Calendar
- Capacity
- Settings
- React Routerによるページ遷移
- サイドバーからのDashboardへのナビゲーション

※ 現在はUIを中心としたプロトタイプです。一部の表示データはサンプルです。

## 3. Tech Stack

| Category | Technology |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Language | JavaScript |
| Styling | CSS |
| Routing | React Router |
| Version Control | Git / GitHub |
| Deployment | Vercel |

## 4. Project Structure

```text
calendar-app/
├── public/
├── src/
│   ├── assets/
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Calendar.jsx
│   │   ├── Capacity.jsx
│   │   └── Settings.jsx
│   ├── styles/
│   │   ├── Dashboard.css
│   │   ├── Calendar.css
│   │   ├── Capacity.css
│   │   └── Settings.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## 5. Getting Started

### Requirements

- Node.js
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

ローカル開発サーバーを起動し、ブラウザから表示を確認します。

## 6. Roadmap

今後の開発予定：

- [x] Basic UI implementation
- [x] Page routing
- [x] Sidebar navigation
- [ ] Custom cursor and motion effects
- [ ] Calendar interaction
- [ ] Database integration
- [ ] Google Calendar integration
- [ ] API development
- [ ] Authentication and access control

## 7. Development Status

**Status: In Development**

本プロジェクトは、Works Digitalの業務管理・情報統合サービス構想の一環として開発しています。

機能やシステム構成は、開発の進捗に応じて段階的に更新します。

---

WORKS DIGITAL  
Business & System Design
