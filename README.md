## О проекте
Fast File Manager — это простой файловый менеджер с бэкендом на Node.js/Express и фронтендом на React + TypeScript (Vite).  
Он позволяет копировать файлы и папки через веб-интерфейс, напоминающий Проводник Windows.

---

## Структура проекта
fast-file-manager/
├─ server/ # Бэкенд
│ ├─ index.ts # Основной серверный файл
│ └─ fileOps.ts # Функции копирования файлов и папок
├─ client/ # Фронтенд
│ └─ src/
│ ├─ components/ # Компоненты интерфейса
│ ├─ App.tsx # Основной компонент приложения
│ └─ main.tsx # Точка входа
├─ package.json # Настройки Node.js проекта
├─ tsconfig.json # Настройки TypeScript
└─ README.md # Этот файл
<img width="631" height="366" alt="image" src="https://github.com/user-attachments/assets/14872810-c3cb-4351-a5ea-c36b1423e268" />


---

## Установка

### 1. Клонирование репозитория
```bash
git clone <URL_репозитория>
cd fast-file-manager

Бэкенд
cd server
npm install
npm start

Фронтенд будет доступен по адресу, который выведет Vite (по умолчанию http://localhost:5173)

API
Копирование файла

POST http://localhost:4000/copy-file
Content-Type: application/json
Тело запроса:

{
  "src": "C:/path/to/source.txt",
  "dest": "C:/path/to/dest.txt"
}

Копирование папки

POST http://localhost:4000/copy-folder
Content-Type: application/json
Тело запроса:

{
  "src": "C:/path/to/source-folder",
  "dest": "C:/path/to/dest-folder"
}

Особенности

Быстрое копирование файлов и папок с использованием Node.js fs.promises.cp (Node >=16)

Визуальный интерфейс в стиле Проводника Windows

Реализована навигация по папкам (Breadcrumb)

Можно расширять для других операций с файлами (удаление, переименование и т.д.)
