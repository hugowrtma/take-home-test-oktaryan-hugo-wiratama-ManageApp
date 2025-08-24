# ManageApp

ManageApp is a simple and efficient management system for your products and users. Built with Laravel as the backend and React (Inertia.js) as the frontend, everything you need in one place.

![ManageApp Preview](https://via.placeholder.com/800x400/3B82F6/ffffff?text=ManageApp+Dashboard)

## 🚀 Features

-   **Product Management**: Easily add, edit, and organize your products
-   **User Role Management**: Control user access with role-based permissions
-   **Intuitive Dashboard**: Clean and easy-to-use interface
-   **Role-based Access**: Admins can manage everything, while users can only access their own data

## 📋 System Requirements

-   PHP >= 8.0
-   Composer
-   Node.js & npm
-   MySQL/PostgreSQL/SQLite

## 🛠️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/username/manageapp.git
cd manageapp
```

### 2. Install Backend Dependencies

```bash
composer install
```

### 3. Environment Configuration

```bash
cp .env.example .env
```

Edit the `.env` file and configure your database settings:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=manageapp
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### 4. Generate Application Key

```bash
php artisan key:generate
```

### 5. Run Database Migrations

```bash
php artisan migrate
```

### 6. Seed Database (Optional)

```bash
php artisan db:seed
```

### 7. Install Frontend Dependencies

Navigate to the resources/js directory:

```bash
cd resources/js
npm install
```

### 8. Build Frontend Assets

```bash
npm run dev
```

### 9. Start the Server

Open a new terminal and run:

```bash
php artisan serve
```

The application will be available at `http://localhost:8000`

## 👤 Default Admin Account

After running `php artisan db:seed`, you can use the default admin account:

-   **Email**: `admin@mail.com`
-   **Password**: `password`

## 🎯 Usage

1. Access the application in your browser: `http://localhost:8000`
2. Login using the default admin account or register a new account
3. Admins can access all management features
4. Regular users can only manage their own products

## 📁 Project Structure

```
manageapp/
├── app/
│   ├── Http/Controllers/
│   ├── Models/
│   └── ...
├── resources/
│   ├── js/
│   │   ├── Components/
│   │   ├── Pages/
│   │   └── app.jsx
│   └── views/
├── routes/
├── database/
│   ├── migrations/
│   └── seeders/
└── ...
```

## 🔧 Development

### Frontend Development

For frontend development, run:

```bash
cd resources/js
npm run dev
```

This will start the Vite development server with hot reload.

### Backend Development

For backend development, make sure the Laravel server is running:

```bash
php artisan serve
```

## 🤝 Contributing

1. Fork this repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Create a Pull Request

## 📝 License

This project is licensed under the [MIT License](LICENSE).

## 🐛 Bug Reports

If you find any bugs or want to request new features, please create an issue in this repository.

---

**ManageApp** © 2025 - Built with ❤️ using Laravel & React
