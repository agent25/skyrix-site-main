---
description: Инструкция по загрузке проекта в GitLab
---

# Инструкция по загрузке проекта в GitLab

Следуйте этим шагам, чтобы загрузить ваш проект «Skyrix» на GitLab.

### 1. Подготовка на стороне GitLab
1. Войдите в свой аккаунт на [gitlab.com](https://gitlab.com).
2. Нажмите **New project** -> **Create blank project**.
3. Укажите имя проекта (например, `skyrix-site`).
4. Выберите уровень доступа (**Private** или **Public**).
5. **Важно:** Снимите галочку с "Initialize repository with a README", так как у вас уже есть файлы.
6. Нажмите **Create project**.
7. После создания скопируйте ссылку на репозиторий (формата `https://gitlab.com/username/project.git`).

### 2. Подготовка локального проекта
Откройте терминал в папке проекта (`e:\skyrix-site-main\skyrix-site-main`) и выполните:

```bash
# Инициализация git (если еще не сделано)
git init

# Настройка имени и почты (если новый компьютер/аккаунт)
git config --global user.name "Ваше Имя"
git config --global user.email "your@email.com"
```

### 3. Добавление и сохранение файлов
```bash
# Добавить все файлы (кроме тех, что в .gitignore)
git add .

# Сделать первый снимок (commit)
git commit -m "Initial commit: Skyrix Site with UI enhancements"
```

### 4. Привязка к GitLab и загрузка
Замените `URL_РЕПОЗИТОРИЯ` на ссылку, которую вы скопировали в пункте 1.

```bash
# Привязать локальную папку к GitLab
git remote add origin URL_РЕПОЗИТОРИЯ

# Переименовать основную ветку в main (стандарт GitLab)
git branch -M main

# Загрузить код на сервер
git push -u origin main
```

---

### Частые ошибки
* **"Permission denied":** Убедитесь, что вы вошли в GitLab в браузере или настроили SSH-ключи. При первом `push` может всплыть окно авторизации.
* **"Remote origin already exists":** Если вы уже пробовали добавлять, сначала удалите старую привязку командой `git remote remove origin`, а потом добавьте новую.
