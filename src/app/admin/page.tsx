// Указываем, что это клиентский компонент (использует браузерные API и состояние)
"use client"

// Импортируем хук useState для управления состоянием компонента
import { useState } from "react";
// Импортируем необходимые UI компоненты из библиотеки HeroUI
import { Button, Card, CardBody, CardHeader, Input, Form, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/react";

// Определяем интерфейс для объекта пользователя с типизацией полей
interface User {
  id: string;        // Уникальный идентификатор пользователя
  name: string;      // Имя пользователя
  email: string;     // Email адрес пользователя
  role: string;      // Роль пользователя (admin, user, moderator)
  createdAt: string; // Дата создания пользователя
}

// Основной компонент панели администратора
export default function AdminPanel() {
  // Состояние для хранения списка всех пользователей
  // Инициализируем с одним пользователем-администратором по умолчанию
  const [users, setUsers] = useState<User[]>([
    {
      id: "1",                                    // Уникальный ID
      name: "Администратор",                      // Имя по умолчанию
      email: "admin@example.com",                 // Email по умолчанию
      role: "admin",                              // Роль администратора
      createdAt: new Date().toLocaleDateString() // Текущая дата в формате строки
    }
  ]);

  // Состояние для хранения данных формы добавления пользователя
  const [formData, setFormData] = useState({
    name: "",        // Поле имени (пустое по умолчанию)
    email: "",       // Поле email (пустое по умолчанию)
    role: "user"     // Роль по умолчанию - обычный пользователь
  });

  // Состояние для хранения ошибок валидации формы
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Функция для валидации email адреса с помощью регулярного выражения
  const validateEmail = (email: string) => {
    // Регулярное выражение для проверки корректности email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Возвращаем true если email соответствует формату, false если нет
    return emailRegex.test(email);
  };

  // Функция для валидации всей формы перед отправкой
  const validateForm = () => {
    // Создаем объект для хранения ошибок валидации
    const newErrors: {[key: string]: string} = {};

    // Проверяем, что поле имени не пустое (убираем пробелы)
    if (!formData.name.trim()) {
      newErrors.name = "Имя обязательно";
    }

    // Проверяем поле email
    if (!formData.email.trim()) {
      // Если email пустой - добавляем ошибку
      newErrors.email = "Email обязателен";
    } else if (!validateEmail(formData.email)) {
      // Если email не соответствует формату - добавляем ошибку
      newErrors.email = "Некорректный email";
    } else if (users.some(user => user.email === formData.email)) {
      // Если email уже существует в списке пользователей - добавляем ошибку
      newErrors.email = "Пользователь с таким email уже существует";
    }

    // Сохраняем ошибки в состояние
    setErrors(newErrors);
    // Возвращаем true если ошибок нет (форма валидна), false если есть ошибки
    return Object.keys(newErrors).length === 0;
  };

  // Обработчик отправки формы добавления пользователя
  const handleSubmit = (e: React.FormEvent) => {
    // Предотвращаем стандартное поведение формы (перезагрузку страницы)
    e.preventDefault();
    
    // Проверяем валидность формы, если не валидна - прерываем выполнение
    if (!validateForm()) {
      return;
    }

    // Создаем новый объект пользователя с данными из формы
    const newUser: User = {
      id: Date.now().toString(),              // Генерируем уникальный ID на основе текущего времени
      name: formData.name,                    // Берем имя из формы
      email: formData.email,                  // Берем email из формы
      role: formData.role,                    // Берем роль из формы
      createdAt: new Date().toLocaleDateString() // Устанавливаем текущую дату
    };

    // Добавляем нового пользователя в список (создаем новый массив с существующими + новый)
    setUsers([...users, newUser]);
    // Очищаем форму, сбрасывая все поля к значениям по умолчанию
    setFormData({ name: "", email: "", role: "user" });
    // Очищаем ошибки валидации
    setErrors({});
  };

  // Функция для удаления пользователя по его ID
  const handleDeleteUser = (userId: string) => {
    // Фильтруем массив пользователей, исключая пользователя с указанным ID
    setUsers(users.filter(user => user.id !== userId));
  };

  // Возвращаем JSX разметку компонента
  return (
    // Основной контейнер с отступами и максимальной шириной
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Заголовок страницы */}
      <div className="mb-8">
        {/* Главный заголовок панели администратора */}
        <h1 className="text-3xl font-bold text-center mb-2">Панель администратора</h1>
        {/* Подзаголовок с описанием */}
        <p className="text-center text-gray-600">Управление пользователями системы</p>
      </div>

      {/* Сетка для размещения формы и списка пользователей */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Карточка с формой добавления пользователя */}
        <Card className="w-full">
          {/* Заголовок карточки */}
          <CardHeader>
            <h2 className="text-xl font-semibold">Добавить пользователя</h2>
          </CardHeader>
          {/* Тело карточки с формой */}
          <CardBody>
            {/* Форма с обработчиком отправки */}
            <Form className="w-full" onSubmit={handleSubmit}>
              {/* Контейнер для полей формы с вертикальными отступами */}
              <div className="space-y-4">
                {/* Поле ввода имени пользователя */}
                <Input
                  label="Имя пользователя"                    // Подпись поля
                  placeholder="Введите имя"                   // Подсказка в поле
                  value={formData.name}                       // Значение из состояния
                  classNames={{                              // Стили для компонента
                    inputWrapper: "bg-default-100",          // Фон обертки поля
                    input: "text-sm focus:outline-none text-black", // Стили самого поля с черным текстом
                    label: "text-black"                      // Черный цвет для подписи
                  }}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} // Обработчик изменения
                  isInvalid={!!errors.name}                  // Показывать ли ошибку
                  errorMessage={errors.name}                 // Текст ошибки
                />

                {/* Поле ввода email */}
                <Input
                  label="Email"                              // Подпись поля
                  placeholder="Введите email"                // Подсказка в поле
                  type="email"                               // Тип поля для валидации браузера
                  value={formData.email}                     // Значение из состояния
                  classNames={{                              // Стили для компонента
                    inputWrapper: "bg-default-100",          // Фон обертки поля
                    input: "text-sm focus:outline-none text-black", // Стили самого поля с черным текстом
                    label: "text-black"                      // Черный цвет для подписи
                  }}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })} // Обработчик изменения
                  isInvalid={!!errors.email}                 // Показывать ли ошибку
                  errorMessage={errors.email}                // Текст ошибки
                />

                {/* Выпадающий список для выбора роли */}
                <div>
                  {/* Подпись для селекта */}
                  <label className="block text-sm font-medium mb-2 text-black">Роль</label>
                  {/* HTML селект для выбора роли */}
                  <select
                    value={formData.role}                    // Текущее значение из состояния
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })} // Обработчик изменения
                    className="w-full p-3 border border-gray-300 rounded-lg bg-default-100 focus:outline-none focus:ring-2 focus:ring-primary text-black" // Стили селекта с черным текстом
                  >
                    {/* Опции для выбора роли */}
                    <option value="user">Пользователь</option>
                    <option value="admin">Администратор</option>
                    <option value="moderator">Модератор</option>
                  </select>
                </div>

                {/* Кнопка отправки формы */}
                <Button 
                  color="primary"                            // Цвет кнопки
                  type="submit"                              // Тип кнопки (отправка формы)
                  className="w-full"                         // Полная ширина
                >
                  Добавить пользователя
                </Button>
              </div>
            </Form>
          </CardBody>
        </Card>

        {/* Карточка со списком пользователей */}
        <Card className="w-full">
          {/* Заголовок карточки с количеством пользователей */}
          <CardHeader>
            <h2 className="text-xl font-semibold">Список пользователей ({users.length})</h2>
          </CardHeader>
          {/* Тело карточки с таблицей */}
          <CardBody>
            {/* Контейнер с горизонтальной прокруткой для мобильных устройств */}
            <div className="overflow-x-auto">
              {/* Таблица пользователей */}
              <Table aria-label="Список пользователей">
                {/* Заголовки колонок таблицы */}
                <TableHeader>
                  <TableColumn className="text-black font-semibold">ИМЯ</TableColumn>
                  <TableColumn className="text-black font-semibold">EMAIL</TableColumn>
                  <TableColumn className="text-black font-semibold">РОЛЬ</TableColumn>
                  <TableColumn className="text-black font-semibold">ДАТА СОЗДАНИЯ</TableColumn>
                  <TableColumn className="text-black font-semibold">ДЕЙСТВИЯ</TableColumn>
                </TableHeader>
                {/* Тело таблицы с данными пользователей */}
                <TableBody>
                  {/* Проходим по массиву пользователей и создаем строки */}
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      {/* Ячейка с именем пользователя */}
                      <TableCell className="text-black">{user.name}</TableCell>
                      {/* Ячейка с email пользователя */}
                      <TableCell className="text-black">{user.email}</TableCell>
                      {/* Ячейка с ролью пользователя */}
                      <TableCell>
                        {/* Стилизованный бейдж роли с условными стилями */}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.role === 'admin' 
                            ? 'bg-red-100 text-red-800'
                            : user.role === 'moderator'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {/* Условное отображение названия роли */}
                          {user.role === 'admin' ? 'Администратор' : 
                           user.role === 'moderator' ? 'Модератор' : 'Пользователь'}
                        </span>
                      </TableCell>
                      {/* Ячейка с датой создания */}
                      <TableCell className="text-black">{user.createdAt}</TableCell>
                      {/* Ячейка с кнопкой удаления */}
                      <TableCell>
                        <Button
                          size="sm"
                          color="danger"
                          variant="light"
                          onPress={() => handleDeleteUser(user.id)}
                        >
                          Удалить
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
