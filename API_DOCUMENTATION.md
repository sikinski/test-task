# API Documentation

## Общая информация

API использует REST-подобный подход с JSON-форматом данных. Все запросы выполняются методом POST.

**Базовый URL:** `https://{domain}/api/`

**Формат запроса:**
- Content-Type: `application/json`
- Метод: `POST`
- Тело запроса содержит JSON с обязательным полем `action`

**Формат ответа:**
```json
{
  "success": true|false,
  "error": "string",
  "data": {},
  "totalCount": 0
}
```

## Структура запроса

```json
{
  "action": "string",      // Обязательное поле - действие
  "prefix": "string",      // Опционально - префикс класса (obj, voc, vw)
  "params": {}             // Параметры запроса
}
```

## Основные Endpoints

### 1. Товары (Goods)

#### GET /api/goods - Получить список товаров

**Action:** `datalist`

**Prefix:** `vw` или `obj`

**Параметры:**
```json
{
  "action": "datalist",
  "prefix": "vw",
  "params": {
    "visible": 1,              // Фильтр по видимости (0/1)
    "categories": 123,         // ID категории
    "main_category": 123,     // ID главной категории
    "parent_id": 123,          // ID родительского товара
    "colors": [1, 2, 3],       // Массив ID цветов
    "sizes": [1, 2, 3],        // Массив ID размеров
    "min_price": 1000,         // Минимальная цена
    "max_price": 5000,         // Максимальная цена
    "marks": 1,                // ID марки
    "sort": "popular",         // Сортировка: popular, new, old, exp, chip, action
    "page_num": 1,             // Номер страницы
    "limit": 12,               // Количество на странице
    "not_id": 123,             // Исключить ID
    "ids": [1, 2, 3],          // Массив ID для фильтрации
    "in_list": 1,              // В списке (для stories)
    "is_not_modal": 1,         // Не модальные
    "is_not_group": "string",  // Исключить группу
    "client_tg_username": "string", // Telegram username клиента
    "chat_id": 123,            // Chat ID клиента
    "cnt_only": 0              // Только количество (без данных)
  }
}
```

**Ответ:**
```json
{
  "success": true,
  "error": "",
  "data": [
    {
      "id": 123,
      "articul": "ART-001",
      "name": "Название товара",
      "cnt": 10,
      "price": 1500,
      "old_price": 2000,
      "img": "https://domain.com/path/to/image.jpg",
      "alias": "product-alias",
      "is_cdek_ff": 1,
      "is_main_product_only": 0
    }
  ],
  "totalCount": 50
}
```

#### GET /api/goods - Получить один товар

**Action:** `dataitem`

**Prefix:** `vw` или `obj`

**Параметры:**
```json
{
  "action": "dataitem",
  "prefix": "vw",
  "params": {
    "id": 123,                 // ID товара
    "alias": "product-alias",  // Или alias товара
    "visible": 1               // Фильтр по видимости
  }
}
```

**Ответ:** Расширенная информация о товаре с параметрами, цветами, размерами, конфигурациями и т.д.

#### GET /api/goods - Получить параметр товара

**Action:** `dataparam`

**Параметры:**
```json
{
  "action": "dataparam",
  "prefix": "obj",
  "params": {
    "id": 123,
    "field": "alias"
  }
}
```

#### POST /api/goods - Обновить просмотры товара

**Action:** `update_good_views`

**Параметры:**
```json
{
  "action": "update_good_views",
  "prefix": "obj",
  "params": {
    "id": 123
  }
}
```

---

### 2. Категории (Categories / Goods Types)

#### GET /api/goods_types - Получить список категорий

**Action:** `datalist`

**Prefix:** `voc`

**Параметры:**
```json
{
  "action": "datalist",
  "prefix": "voc",
  "params": {
    "visible": 1,
    "parent_id": 123,
    "sort": "menu_position",
    "page_num": 1,
    "limit": 100
  }
}
```

---

### 3. Клиенты (Clients)

#### POST /api/clients - Авторизация пользователя

**Action:** `auth_user`

**Параметры:**
```json
{
  "action": "auth_user",
  "prefix": "obj",
  "params": {
    "chat_id": 123456789,
    "tg_username": "username",
    "first_name": "Имя",
    "last_name": "Фамилия"
  }
}
```

**Ответ:** Информация о клиенте с корзиной и избранным

#### GET /api/clients - Получить информацию о клиенте

**Action:** `dataitem`

**Параметры:**
```json
{
  "action": "dataitem",
  "prefix": "obj",
  "params": {
    "chat_id": 123456789,
    "tg_username": "username"
  }
}
```

#### POST /api/clients - Сохранить данные клиента

**Action:** `datasave`

**Параметры:**
```json
{
  "action": "datasave",
  "prefix": "obj",
  "params": {
    "id": 123,
    "name": "Имя",
    "phone": "+79001234567",
    "email": "email@example.com"
  }
}
```

#### POST /api/clients - Синхронизация локальных данных

**Action:** `sync_local_data`

**Параметры:**
```json
{
  "action": "sync_local_data",
  "prefix": "obj",
  "params": {
    "chat_id": 123456789,
    "sync_data": "cart" // или "wishlist" или оба
  }
}
```

#### POST /api/clients - Принять cookie

**Action:** `accept_cookie`

**Параметры:**
```json
{
  "action": "accept_cookie",
  "params": {
    "chat_id": 123456789
  }
}
```

---

### 4. Заказы (Orders)

#### GET /api/orders - Получить список заказов

**Action:** `datalist`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "datalist",
  "prefix": "obj",
  "params": {
    "chat_id": 123456789,
    "client_tg_username": "username",
    "page_num": 1,
    "limit": 24
  }
}
```

#### GET /api/orders - Получить один заказ

**Action:** `dataitem`

**Параметры:**
```json
{
  "action": "dataitem",
  "prefix": "obj",
  "params": {
    "id": 123
  }
}
```

#### POST /api/orders - Создать заказ

**Action:** `create_order`

**Параметры:**
```json
{
  "action": "create_order",
  "prefix": "obj",
  "params": {
    "chat_id": 123456789,
    "client_data": {
      "name": "Имя",
      "phone": "+79001234567",
      "email": "email@example.com",
      "address": "Адрес доставки"
    },
    "delivery_id": 1,          // 1 - самовывоз, 2 - курьер, 3 - CDEK, и т.д.
    "payment_id": 1,           // 1 - наличные, 2 - карта на сайте, и т.д.
    "cart": [
      {
        "good_id": 123,
        "color_id": 1,
        "size_id": 2,
        "cnt": 1
      }
    ],
    "promocode": "PROMO123"
  }
}
```

#### POST /api/orders - Создать заказ для юридического лица

**Action:** `create_order_jur`

**Параметры:** Аналогично `create_order`, но с дополнительным полем `jur_id` в `client_data`

#### POST /api/orders - Создать ссылку на счет

**Action:** `create_invoice_link`

**Параметры:**
```json
{
  "action": "create_invoice_link",
  "params": {
    "order_id": 123
  }
}
```

---

### 5. Баннеры (Banners)

#### GET /api/banners - Получить список баннеров

**Action:** `datalist`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "datalist",
  "prefix": "obj",
  "params": {
    "visible": 1,
    "is_not_modal": 1,
    "page_num": 1,
    "limit": 6
  }
}
```

---

### 6. Простые страницы (Simple Pages)

#### GET /api/simple_pages - Получить список страниц

**Action:** `datalist`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "datalist",
  "prefix": "obj",
  "params": {
    "visible": 1
  }
}
```

#### GET /api/simple_pages - Получить одну страницу

**Action:** `dataitem`

**Параметры:**
```json
{
  "action": "dataitem",
  "prefix": "obj",
  "params": {
    "alias": "page-alias",
    "visible": 1
  }
}
```

---

### 7. Информация о приложении (About)

#### GET /api/about - Получить информацию о приложении

**Action:** `datainfo`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "datainfo",
  "prefix": "obj",
  "params": {}
}
```

---

### 8. SEO

#### GET /api/seo - Получить SEO данные

**Action:** `get_seo`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "get_seo",
  "prefix": "obj",
  "params": {
    "url": "/catalog/category"
  }
}
```

---

### 9. Фильтры (Filters)

#### GET /api/filters - Получить фильтры

**Action:** `getfilters`

**Prefix:** `voc`

**Параметры:**
```json
{
  "action": "getfilters",
  "prefix": "voc",
  "params": {
    "categories": 123
  }
}
```

---

### 10. Отзывы (Reviews)

#### POST /api/reviews - Загрузить отзыв

**Action:** `upload_review`

**Content-Type:** `multipart/form-data`

**Параметры:**
- `good_id`: ID товара
- `client_id`: ID клиента
- `rating`: Оценка (1-5)
- `comment`: Текст отзыва
- `media_files[]`: Массив файлов (изображения)

#### GET /api/reviews - Получить отзывы

**Action:** `get_review`

**Prefix:** `vw`

**Параметры:**
```json
{
  "action": "get_review",
  "prefix": "vw",
  "params": {
    "good_id": 123,
    "page_num": 1,
    "limit": 10
  }
}
```

---

### 11. Промокоды (Promocodes)

#### POST /api/promocode - Проверить промокод

**Action:** `promocode_info`

**Параметры:**
```json
{
  "action": "promocode_info",
  "params": {
    "code": "PROMO123",
    "chat_id": 123456789
  }
}
```

---

### 12. Триггеры/Акции (Triggers)

#### POST /api/triggers - Получить информацию о триггере

**Action:** `trigger_info`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "trigger_info",
  "prefix": "obj",
  "params": {
    "chat_id": 123456789,
    "cart": [
      {
        "good_id": 123,
        "cnt": 1
      }
    ]
  }
}
```

---

### 13. SMS

#### POST /api/sms - Отправить SMS

**Action:** `send_sms`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "send_sms",
  "prefix": "obj",
  "params": {
    "phone": "+79001234567"
  }
}
```

---

### 14. Доплата (Surcharge)

#### POST /api/surcharge - Рассчитать доплату

**Action:** `surcharge`

**Параметры:**
```json
{
  "action": "surcharge",
  "params": {
    "order_id": 123,
    "amount": 500
  }
}
```

---

### 15. ИНН / Юридические лица

#### POST /api/inn - Получить информацию по ИНН

**Action:** `inn`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "inn",
  "prefix": "obj",
  "params": {
    "inn": "1234567890"
  }
}
```

#### POST /api/inn - Получить список компаний клиента

**Action:** `get_jur`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "get_jur",
  "prefix": "obj",
  "params": {
    "client_id": 123
  }
}
```

#### POST /api/inn - Сохранить компанию

**Action:** `save_jur`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "save_jur",
  "prefix": "obj",
  "params": {
    "client_id": 123,
    "inn": "1234567890",
    "name": "Название компании",
    "legal_address": "Юридический адрес"
  }
}
```

---

### 16. Марки (Marks)

#### GET /api/marks - Получить список марок

**Action:** `get_marks`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "get_marks",
  "prefix": "obj",
  "params": {
    "categories": 123
  }
}
```

---

### 17. Блоки главной страницы

#### GET /api/blocks_main_page - Получить блоки главной страницы

**Action:** `get_blocks_main_page`

**Prefix:** `obj`

**Параметры:**
```json
{
  "action": "get_blocks_main_page",
  "prefix": "obj",
  "params": {
    "visible": 1
  }
}
```

---

### 18. НДС

#### GET /api/nds_rate - Получить ставку НДС

**Action:** `get_app_nds`

**Prefix:** `voc`

**Параметры:**
```json
{
  "action": "get_app_nds",
  "prefix": "voc",
  "params": {}
}
```

---

## Службы доставки

### CDEK

#### POST /sdek-api/ - Рассчитать стоимость доставки CDEK

**Action:** `calc`

**Параметры:**
```json
{
  "action": "calc",
  "params": {
    "from_location": {
      "code": 270
    },
    "to_location": {
      "code": 137
    },
    "packages": [
      {
        "weight": 1000,
        "length": 10,
        "width": 10,
        "height": 10
      }
    ]
  }
}
```

### Деловые линии

#### POST /del_lin/ - Получить терминалы

**Action:** `request_terminals`

**Prefix:** `obj`

#### POST /del_lin/ - Рассчитать стоимость доставки

**Action:** `calc`

**Prefix:** `obj`

### Почта России

#### POST /pochta_rus/ - Рассчитать стоимость доставки

**Action:** `calc`

**Параметры:**
```json
{
  "action": "calc",
  "params": {
    "weight": 1000,
    "from_index": "101000",
    "to_index": "190000"
  }
}
```

### Яндекс Доставка

#### POST /ya_delivery/ - Рассчитать стоимость доставки

**Action:** `calc`

#### POST /ya_delivery/ - Получить информацию о времени доставки

**Action:** `getTimeInfo`

### FF CDEK

#### POST /ff_cdek/ - Рассчитать стоимость доставки FF CDEK

**Action:** `calc`

---

## AJAX Endpoints (Admin)

**Базовый URL:** `/admin/ajax.php?mode={mode}`

Доступные режимы:
- `actions_goods` - Действия с товарами
- `autocomplete` - Автодополнение
- `change_param` - Изменить параметр
- `chats` - Чаты
- `clients` - Клиенты
- `contact_data_delete` - Удалить контактные данные
- `contact_data_save` - Сохранить контактные данные
- `create_nkl` - Создать НКЛ
- `create_upd` - Создать УПД
- `delete_row` - Удалить строку
- `dop_photo` - Дополнительное фото
- `download` - Скачать
- `editor_upload` - Загрузка в редактор
- `gallery` - Галерея
- `get_list_by_filters` - Получить список по фильтрам
- `get_params_by_id` - Получить параметры по ID
- `get_pvz_list` - Получить список ПВЗ
- `goods_composition` - Состав товара
- `goods_filter` - Фильтр товаров
- `jstree` - JSTree
- `lookbook_goods` - Товары lookbook
- `lookbook_items` - Элементы lookbook
- `office_templ` - Шаблоны офиса
- `recount_order` - Пересчитать заказ
- `review_delete` - Удалить отзыв
- `review_save` - Сохранить отзыв
- `role_settings` - Настройки ролей
- `save_pvz` - Сохранить ПВЗ
- `select_list_by_parent` - Список по родителю
- `select_list_by_table` - Список по таблице
- `services_options_delete` - Удалить опции услуг
- `services_options_save` - Сохранить опции услуг
- `single_photo` - Одно фото
- `team_links_delete` - Удалить ссылки команды
- `team_links_save` - Сохранить ссылки команды
- `toggle_param` - Переключить параметр
- `toggle_visability` - Переключить видимость
- `triggers_goods` - Триггеры товаров

---

## Bot API

**Базовый URL:** `/admin/bot/index.php`

API для работы с Telegram ботом.

---

## Коды доставки

- `1` - Самовывоз
- `2` - Курьер
- `3` - CDEK
- `4` - Со склада
- `5` - Деловые линии
- `6` - Почта России
- `7` - Яндекс Доставка

## Коды оплаты

- `1` - Наличные
- `2` - Карта на сайте
- `3` - CDEK Pay
- `4` - Счет

## Типы скидок

- `1` - Процент
- `2` - Рубли

---

## Примеры использования

### Получить список товаров в категории

```bash
curl -X POST https://domain.com/api/goods \
  -H "Content-Type: application/json" \
  -d '{
    "action": "datalist",
    "prefix": "vw",
    "params": {
      "visible": 1,
      "categories": 5,
      "page_num": 1,
      "limit": 20,
      "sort": "popular"
    }
  }'
```

### Создать заказ

```bash
curl -X POST https://domain.com/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "action": "create_order",
    "prefix": "obj",
    "params": {
      "chat_id": 123456789,
      "client_data": {
        "name": "Иван Иванов",
        "phone": "+79001234567",
        "email": "ivan@example.com",
        "address": "Москва, ул. Примерная, д. 1"
      },
      "delivery_id": 2,
      "payment_id": 1,
      "cart": [
        {
          "good_id": 123,
          "color_id": 1,
          "size_id": 2,
          "cnt": 1
        }
      ]
    }
  }'
```

---

## Обработка ошибок

Все ошибки возвращаются в формате:
```json
{
  "success": false,
  "error": "Описание ошибки",
  "data": null
}
```

Типичные ошибки:
- `Empty command` - Не указана команда в URL
- `Пользователь не авторизован` - Проблемы с авторизацией
- `Method not found` - Метод не найден
- `No success flag in method` - Метод не вернул флаг успеха

---

## Примечания

1. Все даты в формате `Europe/Moscow` timezone
2. Все цены в копейках или минимальных единицах валюты
3. Изображения возвращаются с полными URL
4. API поддерживает CORS для всех источников (`Access-Control-Allow-Origin: *`)
5. Для некоторых endpoints требуется авторизация (проверка `is_user_login()`)
